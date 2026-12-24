import { setupConvexAuthServer } from "@convex-dev/auth/ssr";
import { api } from "../../convex/_generated/api";

export const auth = setupConvexAuthServer({
    convexUrl: process.env.NEXT_PUBLIC_CONVEX_URL,
    refreshSession: api.auth.refreshSession,
    signOut: api.auth.signOut,
    // Every Convex function that creates a session must be listed here.
    // Match this to what your convex/auth.js exports (example below uses password sign-in).
    signIn: [
        api.auth.signInWithUsernamePassword,
        api.auth.signUpWithUsernamePassword,
        api.auth.completeSignInWithGithub,
    ],
    cookieOptions: { secure: process.env.NODE_ENV === "production" },
});