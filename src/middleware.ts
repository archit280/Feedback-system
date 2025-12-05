import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const cookie = cookies();
  const role = (await cookie).get("role")?.value;
  let rolee = role?.toLowerCase() 
  if (role === "ADMIN") {
    rolee = "dashboard"
  }
  const userId = req.cookies.get("details")?.value;
  const { pathname } = req.nextUrl;

  if (!userId || !role) {
    return NextResponse.redirect(new URL(`/${rolee}`, req.url));
  }

  if (pathname.startsWith("/teacher") && role !== "TEACHER") {
    return NextResponse.redirect(new URL(`/${rolee}`, req.url));
  }

  if (pathname.startsWith("/student") && role !== "STUDENT") {
    return NextResponse.redirect(new URL(`/${rolee}`, req.url));
  }

  if (pathname.startsWith("/principal") && role !== "PRINCIPLE") {
    return NextResponse.redirect(new URL(`/${rolee}`, req.url));
  }

  if (pathname.startsWith("/dashboard") && role !== "ADMIN") {
    return NextResponse.redirect(new URL(`/${rolee}`, req.url));
  }

  return NextResponse.next();
}
