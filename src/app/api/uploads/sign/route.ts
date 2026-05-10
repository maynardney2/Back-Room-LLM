import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, ok } from "@/lib/api";
import { requireSession, can } from "@/lib/auth";

export const runtime = "nodejs";

const SignSchema = z.object({
  filename: z.string().min(1),
  contentType: z.string().min(1),
  sizeBytes: z.number().min(1).max(5 * 1024 * 1024 * 1024), // 5 GB cap
  kind: z.enum(["course-video", "course-doc", "thumbnail", "captions"]),
});

// POST /api/uploads/sign
// Returns a presigned PUT URL for direct-to-S3 upload of large videos /
// documents. Real implementation uses @aws-sdk/s3-request-presigner.
export async function POST(req: NextRequest) {
  const session = await requireSession();
  if (!can(session.role, "course.write.own") && !can(session.role, "course.*")) {
    return fail(403, "forbidden", "Not allowed to upload content");
  }
  const body = await req.json().catch(() => null);
  const parsed = SignSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);

  const key = `${parsed.data.kind}/${session.id}/${Date.now()}-${parsed.data.filename}`;
  return ok({
    bucket: process.env.S3_BUCKET ?? "lumen-lms-content",
    key,
    // Pseudo URL; replace with real signed URL.
    uploadUrl: `https://${process.env.S3_BUCKET}.s3.amazonaws.com/${encodeURIComponent(key)}?X-Amz-Signature=stub`,
    expiresIn: Number(process.env.S3_SIGNED_URL_TTL ?? 900),
    method: "PUT",
    headers: { "Content-Type": parsed.data.contentType },
  });
}
