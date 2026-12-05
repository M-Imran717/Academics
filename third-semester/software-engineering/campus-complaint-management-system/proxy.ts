
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const role_routes = {
    Admin:['/Home','/User','/User/FileComplaint','/User/MyComplaints','/Admin'],
    Student:['/Home','/User','/User/FileComplaint','/User/MyComplaints'],
    Employee:['/Home','/User','/User/FileComplaint','/User/MyComplaints']
  };

  const public_routes = ['/','/Account/signup','/Account/login','/About'];
  const session = request.cookies.get("session")?.value;
  const { pathname } = request.nextUrl;

  if (!session) {
    if(pathname === "/" || pathname.startsWith("/Account/login") || pathname.startsWith("/Account/signup")||pathname.startsWith("/About")){
      return NextResponse.next()
    }else{
    return NextResponse.redirect(new URL("/Account/login", request.url));}
  }

  if (session && (pathname.startsWith("/Account"))) {
    
    return NextResponse.redirect(new URL("/Home", request.url));
  }

  if(session){
    const role:string = JSON.parse(session).role;

    //admin can visit every page so we don't need to restrict admin
    if(role !== "Admin" && (pathname.startsWith("/Admin"))){
      return NextResponse.redirect(new URL("/Home",request.url))
    }
  }

  //If the cookie exists, let them pass through
  return NextResponse.next();
}

//Tell Next.js to ONLY run this middleware on the /Home route
export const config = {
  matcher: [
   "/",
    "/Home/:path*",
    "/User/:path*",
    "/Admin/:path*",
    "/Account/:path*",
    "/About/:path*",
  ],
};
