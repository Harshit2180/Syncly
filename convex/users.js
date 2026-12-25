import { v } from "convex/values";
import { internalMutation, mutation, query } from "./_generated/server";
import { vGithubProfile } from "@convex-dev/auth/methods/github/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createUserGithub = internalMutation({
  args: {
    method: v.object({
      name: v.literal("github"),
      profile: vGithubProfile,
    }),
  },
  returns: v.id("users"),
  handler: async (ctx, { method }) => {
    const { name, login, email } = method.profile;
    return await ctx.db.insert("users", { name: name ?? login, email });
  },
});

export const createUser = internalMutation({
  args: {
    method: v.object({ name: v.literal("usernamePassword"), profile: v.object({}) }),
  },
  returns: v.id("users"),
  handler: async (ctx) => ctx.db.insert("users", {}),
});

export const saveProfile = mutation({
  args: { name: v.string(), email: v.string() },
  handler: async (ctx, { name, email }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not signed in");
    await ctx.db.patch(userId, { name: name.trim(), email: email.trim().toLowerCase() });
  },
});

export const current = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      return null
    }

    return await ctx.db.get(userId)
  }
})