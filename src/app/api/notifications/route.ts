import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, ok } from "@/lib/api";
import { requireSession, can } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  await requireSession();
  return ok([]);
}

const SendSchema = z.object({
  userIds: z.array(z.string()).min(1),
  channel: z.enum(["IN_APP", "EMAIL", "TEAMS"]).default("IN_APP"),
  kind: z.enum([
    "COURSE_ASSIGNED",
    "DEADLINE_REMINDER",
    "CERTIFICATE_ISSUED",
    "CERTIFICATE_EXPIRING",
    "COURSE_PUBLISHED",
    "ANNOUNCEMENT",
  ]),
  title: z.string().min(1),
  body: z.string().optional(),
  linkUrl: z.string().url().optional(),
});

export async function POST(req: NextRequest) {
  const session = await requireSession();
  if (session.role === "EMPLOYEE") return fail(403, "forbidden", "Not allowed");
  const body = await req.json().catch(() => null);
  const parsed = SendSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);

  // In production, fan out to notification workers (in-app, SMTP, Teams webhook)
  // and persist a Notification row per user.
  return ok({ queued: parsed.data.userIds.length, ...parsed.data }, { status: 202 });
}
