"use node";

import { internalAction } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";

/**
 * Node-side Stripe webhook verification and settlement.
 *
 * Lives in "use node" because signature verification needs the stripe SDK
 * (HMAC-SHA256 with timing-safe comparison, scheme/timestamp tolerance
 * handling). The httpAction in stripeWebhook.ts relays the raw payload here;
 * nothing is trusted until constructEvent succeeds — a payload whose
 * signature doesn't verify can never settle a booking.
 */
export const verifyAndSettle = internalAction({
  args: {
    payload: v.string(),
    signature: v.string(),
  },
  handler: async (
    ctx,
    { payload, signature },
  ): Promise<{
    received: boolean;
    handled?: boolean;
    type?: string;
    reason?: string;
    settled?: boolean;
  }> => {
    const key = process.env.STRIPE_SECRET_KEY;
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!key || !secret) {
      // Configuration error — permanent until keys are added.
      throw new Error("VERIFY_FAILED: stripe webhook not configured");
    }

    let event: {
      id: string;
      type: string;
      data: { object: Record<string, unknown> };
    };
    try {
      const Stripe = await import("stripe");
      const stripe = new Stripe.default(key);
      event = stripe.webhooks.constructEvent(
        payload,
        signature,
        secret,
      ) as unknown as typeof event;
    } catch (error) {
      throw new Error(
        `VERIFY_FAILED: ${
          error instanceof Error ? error.message : "bad signature"
        }`,
      );
    }

    // Only this event settles bookings; anything else is ACKed (the http
    // layer returns 200 with our result either way) so Stripe stops retrying.
    if (event.type !== "checkout.session.completed") {
      return { received: true, handled: false, type: event.type };
    }

    const session = event.data.object as {
      id: string;
      payment_status?: string;
      payment_intent?: string | { id?: string } | null;
      metadata?: Record<string, string> | null;
    };
    const bookingId = session.metadata?.bookingId;
    if (!bookingId) {
      return { received: true, handled: false, reason: "no bookingId" };
    }
    if (session.payment_status && session.payment_status !== "paid") {
      // checkout.session.completed with async payment methods can be
      // payment_status "unpaid" — ignore those; payment_failed/webhooks
      // or the poll flow handle them.
      return {
        received: true,
        handled: false,
        reason: `payment_status=${session.payment_status}`,
      };
    }

    const paymentIntentId =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : (session.payment_intent?.id ?? undefined);

    const result = await ctx.runMutation(internal.bookings.settleFromWebhook, {
      bookingId: bookingId as never,
      paymentIntentId,
    });
    return {
      received: true,
      handled: true,
      settled: result.settled,
      reason: result.reason,
    };
  },
});
