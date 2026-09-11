// Freebuff-signed federated tokens are configured in auth.config.ts; the
// providers below handle this project's own sign-in.
//
// Password (email + password): replaces the previous email-otp provider,
// whose delivery relay could only reach Resend test addresses — real user
// inboxes (gmail, etc.) were rejected with 422, so verification codes never
// arrived. Password needs no email delivery at all.
// Anonymous: "Continue as guest" sign-in.
import { convexAuth } from "@convex-dev/auth/server";
import { Anonymous } from "@convex-dev/auth/providers/Anonymous";
import { Password } from "@convex-dev/auth/providers/Password";

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [
    Password({
      // Store an optional display name captured on sign-up (dashboard greets
      // users by it). Email is lowercased so the same address can't create
      // duplicate accounts with different casing.
      profile: (params) => {
        const email = String(params.email ?? "").trim().toLowerCase();
        const rawName =
          typeof params.name === "string" ? params.name.trim().slice(0, 60) : "";
        return {
          email,
          ...(rawName ? { name: rawName } : {}),
        };
      },
    }),
    Anonymous,
  ],
});