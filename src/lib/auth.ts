// Stub auth helper. In production, swap this for NextAuth.js with the
// MicrosoftEntraID provider, JWT session strategy, and a Prisma adapter.
//
// Pseudo-code for production wiring (see docs/ARCHITECTURE.md):
//
//   import NextAuth from "next-auth";
//   import AzureADProvider from "next-auth/providers/azure-ad";
//   import { PrismaAdapter } from "@auth/prisma-adapter";
//   import { prisma } from "./db";
//
//   export const authOptions = {
//     adapter: PrismaAdapter(prisma),
//     providers: [AzureADProvider({ ...env })],
//     session: { strategy: "jwt", maxAge: 60 * 30 },
//     callbacks: { ... role/department claims ... },
//   };

import type { Role } from "./types";

export interface SessionUser {
  id: string;
  email: string;
  role: Role;
  departmentId?: string | null;
}

export async function requireSession(): Promise<SessionUser> {
  // Replace with NextAuth getServerSession
  return {
    id: "u_001",
    email: "alex.reyes@acme.com",
    role: "EMPLOYEE",
    departmentId: "d_it",
  };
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
  // wildcard prefixes: e.g. "course.*" matches "course.read"
  return set.some((p) => p.endsWith(".*") && perm.startsWith(p.slice(0, -1)));
}
