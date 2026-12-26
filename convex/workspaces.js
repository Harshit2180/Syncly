import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const get = query({
    args: {},
    handler: async (ctx) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) return [];

        return await ctx.db
            .query("workspaces")
            .withIndex("by_user_id", (q) => q.eq("userId", userId))
            .collect();
    },
});

export const create = mutation({
    args: {
        name: v.string()
    },
    handler: async (ctx, args) => {
        const userId = await getAuthUserId(ctx);

        if (!userId) {
            throw new Error("Unauthorized")
        }

        const joinCode = "123456"

        const workspaceId = await ctx.db.insert("workspaces", {
            name: args.name,
            userId,
            joinCode
        })

        return workspaceId
    }
})

export const getById = query({
    args: { id: v.id("workspaces") },
    handler: async (ctx, { id }) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) return null;

        const workspace = await ctx.db.get(id);
        return workspace?.userId === userId ? workspace : null;
    },
});