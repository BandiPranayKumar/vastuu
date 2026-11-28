import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;
    const role = (token?.role as string) || "USER";

    // Super admin exclusive route guards
    if (path.startsWith("/admin") && role !== "PLATFORM_ADMIN") {
      return NextResponse.redirect(new URL("/profile?unauthorized=true", req.url));
    }

    // Institutional Desk staff/admin guards
    if (
      path.startsWith("/findnet/desk") &&
      role !== "FINDNET_STAFF" &&
      role !== "FINDNET_ADMIN" &&
      role !== "PLATFORM_ADMIN"
    ) {
      return NextResponse.redirect(new URL("/profile?unauthorized=true", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname;
        // Protect profile routes
        if (path.startsWith("/profile")) {
          return !!token;
        }
        return true;
      },
    },
    pages: {
      signIn: "/auth/login",
    },
  }
);

export const config = {
  matcher: ["/profile/:path*", "/admin/:path*", "/findnet/desk/:path*"],
};
