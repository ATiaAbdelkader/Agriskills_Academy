import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

/**
 * Stripe webhook receiver (payments hardening).
 *
 * The client-side verifyCheckout flow settles bookings when the student's
 * browser returns from Stripe — but the redirect can be interrupted (closed
 * tab, dead connection, phone lock). This endpoint is Stripe's independent
 * notification channel: checkout.session.completed is signature-verified in
 * a Node action (the stripe SDK needs Node), then settled through the same
 * internal mutation path as the redirect flow, so a paid booking converges
 * to "confirmed" no matter which channel arrives first — never double-settles.
 *
 * This file must stay OUT of "use node": Convex only allows plain actions
 * (not httpActions) in Node files. It is deliberately dumb plumbing — it
 * reads the RAW request body (signature verification is over exact bytes)
 * and hands it to the Node verifier. No verification, no settlement here.
 *
 * Setup: add STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET in the project's
 * Keys tab, then in the Stripe dashboard create an endpoint pointing at
 * https://<deployment>.convex.site/stripe_webhook with the
 * checkout.session.completed event selected; copy its signing secret into
 * STRIPE_WEBHOOK_SECRET.
 */
export const stripeWebhook = httpAction(async (ctx, request) => {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return new Response("Missing stripe-signature header", { status: 400 });
  }
  // Raw body — required for signature verification.
  const payload = await request.text();
  try {
    const result = await ctx.runAction(
      internal.stripeWebhookActions.verifyAndSettle,
      { payload, signature },
    );
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    // Verification failures are permanent (400, don't retry);
    // transient server errors surface as 500 so Stripe retries with backoff.
    const isPermanent = message.startsWith("VERIFY_FAILED");
    console.error(
      "Stripe webhook rejected:",
      isPermanent ? message : "settlement error",
      isPermanent ? "" : message,
    );
    return new Response(
      isPermanent ? "Webhook verification failed" : "Settlement failed",
      { status: isPermanent ? 400 : 500 },
    );
  }
});
