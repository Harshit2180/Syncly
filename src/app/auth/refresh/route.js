// src/app/auth/refresh/route.js
import { auth } from "@/lib/serverAuth";
export const POST = auth.refreshHandler;