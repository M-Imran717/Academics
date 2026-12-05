import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {

  const session = request.cookies.get("session")?.value;
  const { pathname } = request.nextUrl;

  if (!session) {
    if (pathname === "/" || pathname.startsWith("/Account/login") || pathname.startsWith("/Account/signup") || pathname.startsWith("/About")) {
      return NextResponse.next()
    } else {
      return NextResponse.redirect(new URL("/Account/login", request.url));
    }
  }

  if (session && pathname.startsWith("/Account")) {
    const role = JSON.parse(session).role;
    if (role === "Admin") {
      return NextResponse.redirect(new URL("/Admin", request.url));
    } else {
      return NextResponse.redirect(new URL("/User", request.url));
    }
  }

  if (session) {
    const role: string = JSON.parse(session).role;

    
    if (role !== "Admin" && pathname.startsWith("/Admin")) {
      return NextResponse.redirect(new URL("/User", request.url))
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/Admin",
    "/Admin/:path*",
    "/User",
    "/User/:path*",
    "/Account/:path*",
    "/About/:path*",
  ],
};