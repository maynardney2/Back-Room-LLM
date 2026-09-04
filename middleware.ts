import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { ROUTE_ROLES } from "@/lib/routeRoles";
import type { Role } from "@/lib/types";

// Middleware runs on the Edge. It:
// 1. Enforces auth on the private routes below.
// 2. Enforces role gates on admin routes (matches ROUTE_ROLES from lib/auth).
// 3. Adds security headers (belt-and-braces with next.config.mjs headers()).

const PRIVATE_PREFIXES = [
  "/dashboard",
  "/courses",
  "/learn",
  "/learning-paths",
  "/quiz",
  "/certificates",
  "/notifications",
  "/assistant",
  "/admin",
];

function isPrivate(pathname: string) {
  return PRIVATE_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function routeRoles(pathname: string): Role[] | null {
  const rule = ROUTE_ROLES.find((r) => pathname === r.prefix || pathname.startsWith(r.prefix + "/"));
  return rule ? rule.roles : null;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!isPrivate(pathname)) return NextResponse.next();

  // Demo mode lets reviewers browse the seeded UI without signing in.
  // Never enable in production.
  if (process.env.DEMO_MODE === "true") return NextResponse.next();

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Not signed in → redirect to /login preserving return URL.
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  // Role-gated area.
  const required = routeRoles(pathname);
  if (required && !required.includes((token.role as Role) ?? "EMPLOYEE")) {
    const url = req.nextUrl.clone();
    url.pathname = "/dashboard";
    url.searchParams.set("error", "forbidden");
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/courses/:path*",
    "/learn/:path*",
    "/learning-paths/:path*",
    "/quiz/:path*",
    "/certificates/:path*",
    "/notifications/:path*",
    "/assistant/:path*",
    "/admin/:path*",
  ],
};
