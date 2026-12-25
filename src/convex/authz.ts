import { getAuthUserId } from "@convex-dev/auth/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import type { Doc } from "./_generated/dataModel";

/**
 * Return the signed-in admin user. Throws when the caller is signed out or
 * does not have the admin role. Shared by admin-only mutations.
 */
export async function requireAdmin(ctx: MutationCtx | QueryCtx): Promise<Doc<"users">> {
  const callerId = await getAuthUserId(ctx);
  if (!callerId) throw new Error("Not signed in.");
  const caller = await ctx.db.get(callerId);
  if (caller?.role !== "admin") {
    throw new Error("Administrator access required.");
  }
  return caller as Doc<"users">;
}
