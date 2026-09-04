// Edge-safe: no Node imports. Consumed by middleware.ts.
import type { Role } from "./types";

export const ROUTE_ROLES: Array<{ prefix: string; roles: Role[] }> = [
  { prefix: "/admin", roles: ["SUPER_ADMIN", "HR_ADMIN", "LD_ADMIN", "IT_ADMIN"] },
];
