import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;
console.log(pathname);

  // 1. User login chha tara login/signup page jana khojdai chha vane
  if (token && (pathname === "/login" || pathname === "/signup")) {
    const url = new URL("/notebook", request.url);
    url.searchParams.set("message", "already_logged_in");
    

    return NextResponse.redirect(url);
  }

  // 2. User login chhaina tara protected page jana khojdai chha vane
  if (!token && pathname.startsWith("/notebook")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Kun kun page ma yo middleware chalaune?
export const config = {
  matcher: ["/login", "/signup", "/notebook/:path*"],
};
