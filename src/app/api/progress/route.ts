import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, ok } from "@/lib/api";
import { requireSession } from "@/lib/auth";

export const runtime = "nodejs";

const ProgressSchema = z.object({
  enrollmentId: z.string(),
  lessonId: z.string(),
  positionSec: z.number().min(0),
  completed: z.boolean().optional(),
  // For anti-skip auditing on no-skip lessons
  fromSec: z.number().optional(),
  toSec: z.number().optional(),
  speed: z.number().min(0.25).max(2.0).optional(),
});

// POST /api/progress — emit lesson watch progress
export async function POST(req: NextRequest) {
  const session = await requireSession();
  const body = await req.json().catch(() => null);
  const parsed = ProgressSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);

  // Production: insert LessonWatchEvent + upsert LessonProgress, then
  // recompute enrollment.progress as % of completed lessons.
  return ok({
    userId: session.id,
    ...parsed.data,
    recordedAt: new Date().toISOString(),
  });
}
