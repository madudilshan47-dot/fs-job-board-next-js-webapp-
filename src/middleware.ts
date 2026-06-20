import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET_KEY = process.env.JWT_SECRET || "super-secret-key-for-assessment";
const key = new TextEncoder().encode(SECRET_KEY);

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("webjob_session")?.value;
  let payload = null;

  if (token) {
    try {
      const verified = await jwtVerify(token, key);
      payload = verified.payload;
    } catch (err) {
      // invalid token
    }
  }

  const isAuthPage = request.nextUrl.pathname.startsWith("/login") || request.nextUrl.pathname.startsWith("/register");
  
  if (isAuthPage) {
    if (payload) {
      return NextResponse.redirect(new URL(getRedirectUrl(payload.role as string), request.url));
    }
    return NextResponse.next();
  }

  // Protected routes
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!payload) return NextResponse.redirect(new URL("/login", request.url));
    if (payload.role !== "ADMIN") return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  if (request.nextUrl.pathname.startsWith("/recruiter")) {
    if (!payload) return NextResponse.redirect(new URL("/login", request.url));
    if (payload.role !== "RECRUITER") return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  if (request.nextUrl.pathname.startsWith("/candidate")) {
    if (!payload) return NextResponse.redirect(new URL("/login", request.url));
    if (payload.role !== "CANDIDATE") return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  return NextResponse.next();
}

function getRedirectUrl(role: string) {
  switch (role) {
    case "ADMIN": return "/admin";
    case "RECRUITER": return "/recruiter";
    case "CANDIDATE": return "/candidate";
    default: return "/";
  }
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/recruiter/:path*",
    "/candidate/:path*",
    "/login",
    "/register",
  ],
};
