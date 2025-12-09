// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const accessToken = req.cookies.get("accessToken")?.value;
  const url = req.nextUrl.clone();

  // Pages that are login/signup
  const authPages = ["/signin", "/signUp"];

  // 1. User is NOT logged in → protect private pages
  if (!accessToken && !authPages.includes(url.pathname)) {
    url.pathname = "/signin";
    return NextResponse.redirect(url);
  }

  // 2. User IS logged in → prevent access to login/signup
  if (accessToken && authPages.includes(url.pathname)) {
    console.log("path")
    url.pathname = "/profile"; // or wherever you want to redirect
    return NextResponse.redirect(url);
  }

  // Otherwise, continue
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/signin",
    "/signUp",
  ],
};
