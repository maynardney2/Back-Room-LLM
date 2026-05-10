import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, ok } from "@/lib/api";
import { requireSession } from "@/lib/auth";
import { enrollments } from "@/lib/mockData";

export const runtime = "nodejs";

// GET /api/enrollments — current user's enrollments
export async function GET() {
  await requireSession();
  return ok(enrollments);
}

const AssignSchema = z.object({
  userIds: z.array(z.string()).min(1),
  courseId: z.string(),
  dueDate: z.string().datetime().optional(),
});

// POST /api/enrollments — admin/manager assigns a course to one or more users
export async function POST(req: NextRequest) {
  const session = await requireSession();
  if (session.role === "EMPLOYEE") return fail(403, "forbidden", "Not allowed");
  const body = await req.json().catch(() => null);
  const parsed = AssignSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);
  return ok(
    parsed.data.userIds.map((u) => ({
      id: `e_${u}_${parsed.data.courseId}`,
      userId: u,
      courseId: parsed.data.courseId,
      status: "ASSIGNED",
      progress: 0,
      dueDate: parsed.data.dueDate ?? null,
    })),
    { status: 201 },
  );
}
