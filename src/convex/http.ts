import { httpRouter } from "convex/server";
import { auth } from "./auth";
import { stripeWebhook } from "./stripeWebhook";

const http = httpRouter();

auth.addHttpRoutes(http);

// Stripe payment webhooks: signature-verified booking settlement for
// payments whose redirect back to the app is interrupted.
// Configure in the Stripe dashboard:
//   POST https://<deployment>.convex.site/stripe_webhook
//   event: checkout.session.completed
http.route({
  path: "/stripe_webhook",
  method: "POST",
  handler: stripeWebhook,
});

export default http;
