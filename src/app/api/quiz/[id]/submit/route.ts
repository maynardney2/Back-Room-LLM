import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, ok } from "@/lib/api";
import { requireSession } from "@/lib/auth";

export const runtime = "nodejs";

const SubmitSchema = z.object({
  answers: z.record(z.string(), z.union([z.number(), z.string(), z.array(z.number())])),
  durationSec: z.number().min(0),
});

// POST /api/quiz/:id/submit
// Server-side grading; clients never see the answer key.
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireSession();
  const body = await req.json().catch(() => null);
  const parsed = SubmitSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);

  // Production: load quiz from DB, grade each question, persist QuizAttempt,
  // and if passed, issue Certificate (see /api/certificates).
  const score = 88; // mocked
  const passed = score >= 80;

  return ok({
    quizId: params.id,
    userId: session.id,
    score,
    passed,
    durationSec: parsed.data.durationSec,
  });
}
