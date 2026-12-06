import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(req: NextRequest) {
  
}

export const config = {
  matcher: [
    "/",
    "/signin",
    "/signup",
    "/notifications",
    "/messages",
    "/reels",
    "/settings",
    "/profile/:path*",
    "/explore",
  ],
};