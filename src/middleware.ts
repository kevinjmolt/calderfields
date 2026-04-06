import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Password for the protected site
const SITE_PASSWORD = "admin/calderfields2026";

// Check if the request is authorized
function isAuthorized(request: NextRequest): boolean {
  const authCookie = request.cookies.get("site-auth");
  return authCookie?.value === SITE_PASSWORD;
}

export function middleware(request: NextRequest) {
  // Skip middleware for static files and API routes
  if (
    request.nextUrl.pathname.startsWith("/_next/") ||
    request.nextUrl.pathname.startsWith("/api/") ||
    request.nextUrl.pathname.startsWith("/assets/") ||
    request.nextUrl.pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Check if user is authorized
  if (isAuthorized(request)) {
    return NextResponse.next();
  }

  // Redirect to login page if not authorized
  if (request.nextUrl.pathname !== "/login") {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|assets/).*)",
  ],
};
