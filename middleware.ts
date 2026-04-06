import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";
import { NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
    const { pathname } = req.nextUrl;
    const isLoggedIn = !!req.auth;

    // Routes that require authentication
    const protectedRoutes = ["/profile", "/chat", "/collection", "/ai"];
    // Routes exclusively for the admin
    const adminRoutes = ["/admin"];
    // Routes exclusively for the creator
    const creatorRoutes = ["/dashboard"];

    const isProtected = protectedRoutes.some((r) => pathname.startsWith(r));
    const isAdminRoute = adminRoutes.some((r) => pathname.startsWith(r));
    const isCreatorRoute = creatorRoutes.some((r) => pathname.startsWith(r));
    const userRole = (req.auth?.user as any)?.role;

    if (!isLoggedIn && (isProtected || isAdminRoute || isCreatorRoute)) {
        const loginUrl = new URL("/auth/login", req.nextUrl.origin);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    if (isLoggedIn) {
        // Prevent non-admins from accessing /admin
        if (isAdminRoute && userRole !== "admin") {
            return NextResponse.redirect(new URL("/", req.nextUrl.origin));
        }

        // Prevent non-creators from accessing /dashboard
        if (isCreatorRoute && userRole !== "creator" && userRole !== "admin") {
            return NextResponse.redirect(new URL("/", req.nextUrl.origin));
        }

        // Redirect admins straight to /admin
        if (userRole === "admin" && (pathname === "/" || pathname.startsWith("/auth") || isProtected || isCreatorRoute)) {
            return NextResponse.redirect(new URL("/admin", req.nextUrl.origin));
        }

        // Redirect creators straight to /dashboard
        if (userRole === "creator" && (pathname === "/" || pathname.startsWith("/auth"))) {
            return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
        }

        // Redirect logged-in standard users away from auth pages
        if (pathname.startsWith("/auth/login") || pathname.startsWith("/auth/register")) {
            return NextResponse.redirect(new URL("/", req.nextUrl.origin));
        }
    }

    return NextResponse.next();
});

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
