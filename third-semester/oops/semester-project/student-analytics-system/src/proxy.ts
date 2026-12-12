// src/proxy.ts
// This file runs before Teacher and HOD pages open.
// It checks the login cookie and stops unauthorized users.

import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const url = request.nextUrl.pathname

  // Get role and teacher_id from cookie
  // Backend created this cookie at login time
  const role = request.cookies.get("role")?.value
  const teacherId = request.cookies.get("teacher_id")?.value

  // Case 1: User is trying to open Teacher or HOD page without login
  // Example: /Teacher/Home or /HOD/Home but no cookie
  if ((url.startsWith("/Teacher") || url.startsWith("/HOD")) && !teacherId) {
    // Stop and send to main page for login
    return NextResponse.redirect(new URL("/", request.url))
  }

  // Case 2: Teacher is trying to open HOD page
  // Example: Teacher opens /HOD/Home
  if (url.startsWith("/HOD") && role !== "HOD") {
    return NextResponse.redirect(new URL("/Teacher/Home", request.url))
  }

  // Case 3: HOD is trying to open Teacher page
  // Example: HOD opens /Teacher/Home
  if (url.startsWith("/Teacher") && role !== "FACULTY") {
    return NextResponse.redirect(new URL("/HOD/Home", request.url))
  }

  // Case 4: Everything is correct, allow to continue
  return NextResponse.next()
}

// Proxy will run only on these pages
export const config = {
  matcher: ["/Teacher/:path*", "/HOD/:path*"],
}

