import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, getPagination, ok, paginated } from "@/lib/api";
import { requireSession, can } from "@/lib/auth";

export const runtime = "nodejs";

const ROLES = ["SUPER_ADMIN","HR_ADMIN","LD_ADMIN","IT_ADMIN","MANAGER","TRAINER","EMPLOYEE"] as const;

export async function GET(req: NextRequest) {
  const session = await requireSession();
  if (!can(session.role, "user.read") && !can(session.role, "user.*")) {
    return fail(403, "forbidden", "Not allowed");
  }
  const url = new URL(req.url);
  const { page, pageSize } = getPagination(url);
  // Production: prisma.user.findMany({ skip, take, orderBy, where: filters })
  return paginated([], 0, page, pageSize);
}

const InviteSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.enum(ROLES).default("EMPLOYEE"),
  departmentId: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const session = await requireSession();
  if (!can(session.role, "user.*")) return fail(403, "forbidden", "Not allowed");
  const body = await req.json().catch(() => null);
  const parsed = InviteSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);
  return ok({ id: "u_new", status: "INVITED", ...parsed.data }, { status: 201 });
}
