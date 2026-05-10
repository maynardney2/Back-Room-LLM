import crypto from "node:crypto";
import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, ok } from "@/lib/api";
import { requireSession } from "@/lib/auth";
import { certificates } from "@/lib/mockData";

export const runtime = "nodejs";

export async function GET() {
  await requireSession();
  return ok(certificates);
}

const IssueSchema = z.object({
  courseId: z.string(),
  courseTitle: z.string(),
  validityDays: z.number().min(0).max(3650).default(365),
});

// POST /api/certificates — issue a certificate after a passing attempt.
// In production, issued only by the server after server-side grading; never
// issued from the client directly.
export async function POST(req: NextRequest) {
  const session = await requireSession();
  const body = await req.json().catch(() => null);
  const parsed = IssueSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);

  const serial = `ACME-CERT-${new Date().getFullYear()}-${Math.floor(Math.random() * 90000 + 10000)}`;
  const issuedAt = new Date();
  const expiresAt = new Date(issuedAt.getTime() + parsed.data.validityDays * 86400000);

  const payload = `${serial}|${session.id}|${parsed.data.courseId}|${issuedAt.toISOString()}`;
  const signature = crypto
    .createHmac("sha256", process.env.ENCRYPTION_KEY ?? "dev-only")
    .update(payload)
    .digest("hex");

  return ok({
    serial,
    userId: session.id,
    courseId: parsed.data.courseId,
    courseTitle: parsed.data.courseTitle,
    issuedAt: issuedAt.toISOString(),
    expiresAt: expiresAt.toISOString(),
    verifyUrl: `/verify/${serial}`,
    signature,
  });
}
