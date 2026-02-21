import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { authConfig } from "@/config/auth.config";

const authHandler = auth((req) => {
  const { auth: authState, nextUrl } = req;
  const isLoggedIn = !!authState?.user;
  const isOnHome = nextUrl.pathname === "/";

  if (authConfig.autoRedirectToKeycloak && isOnHome && !isLoggedIn) {
    return Response.redirect(new URL("/login?callbackUrl=/dashboard", nextUrl));
  }

  const response = NextResponse.next();

  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    `connect-src 'self' ${process.env.KEYCLOAK_BASE_URL || "http://localhost:8081"} ${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}`,
    `frame-src 'self' ${process.env.KEYCLOAK_BASE_URL || "http://localhost:8081"}`,
  ].join("; ");

  response.headers.set("Content-Security-Policy", csp);

  return response;
});

export function proxy(request: NextRequest) {
  const ctx = { params: Promise.resolve({}) };
  return authHandler(request, ctx);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
