import { getServerSession } from "next-auth";
import { authOptions } from "./authOptions";
import type { Role } from "./types";

export interface SessionUser {
  id: string;
  email: string;
  role: Role;
  departmentId?: string | null;
}

// Returns the current session user or null. Callers that need to enforce
// authentication should use `requireSession()`, which returns 401 semantics
// by throwing.
export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    // Dev fallback for /api calls made without a signed-in session (e.g. the
    // static seed pages that ship with the demo). Do NOT return this in
    // production.
    if (process.env.NODE_ENV !== "production") {
      return {
        id: "u_001",
        email: "alex.reyes@acme.com",
        role: "EMPLOYEE",
        departmentId: "d_it",
      };
    }
    return null;
  }
  const u = session.user as { id?: string; email?: string; role?: Role };
  return {
    id: u.id ?? "u_unknown",
    email: u.email ?? "",
    role: (u.role as Role) ?? "EMPLOYEE",
  };
}

export class UnauthenticatedError extends Error {
  constructor() {
    super("Unauthenticated");
    this.name = "UnauthenticatedError";
  }
}

export async function requireSession(): Promise<SessionUser> {
  const u = await getSessionUser();
  if (!u) throw new UnauthenticatedError();
  return u;
}

const PERMS: Record<Role, string[]> = {
  SUPER_ADMIN: ["*"],
  HR_ADMIN:    ["user.*", "course.read", "report.read", "compliance.*"],
  LD_ADMIN:    ["course.*", "path.*", "report.read", "user.read"],
  IT_ADMIN:    ["user.*", "system.*"],
  MANAGER:     ["team.read", "report.read", "course.read", "user.read.team"],
  TRAINER:     ["course.write.own", "course.read"],
  EMPLOYEE:    ["self.*", "course.read", "enrollment.self"],
};

export function can(role: Role, perm: string) {
  const set = PERMS[role] ?? [];
  if (set.includes("*")) return true;
  if (set.includes(perm)) return true;
  return set.some((p) => p.endsWith(".*") && perm.startsWith(p.slice(0, -1)));
}

// Route access rules for the middleware live in ./routeRoles (Edge-safe).
export { ROUTE_ROLES } from "./routeRoles";
