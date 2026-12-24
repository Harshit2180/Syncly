// src/app/auth/signout/route.js
import { auth } from "@/lib/serverAuth";
export const POST = auth.signOutHandler;