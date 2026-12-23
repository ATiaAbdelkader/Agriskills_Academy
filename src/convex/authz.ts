import { getAuthUserId } from "@convex-dev/auth/server";

/**
 * Return the signed-in admin user. Throws when the caller is signed out or
 * does not have the admin role. Shared by admin-only mutations.
 */
export async function requireAdmin(ctx: any): Promise<any> {
  const callerId = await getAuthUserId(ctx);
  if (!callerId) throw new Error("Not signed in.");
  const caller = await ctx.db.get(callerId);
  if (caller?.role !== "admin") {
    throw new Error("Administrator access required.");
  }
  return caller;
}
