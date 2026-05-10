import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/api";
import { requireSession, can } from "@/lib/auth";
import { getCourse } from "@/lib/mockData";

export const runtime = "nodejs";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const c = getCourse(params.id);
  if (!c) return fail(404, "not_found", "Course not found");
  return ok(c);
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireSession();
  if (!can(session.role, "course.*")) return fail(403, "forbidden", "Not allowed");
  const patch = await req.json().catch(() => ({}));
  return ok({ id: params.id, ...patch });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireSession();
  if (!can(session.role, "course.*")) return fail(403, "forbidden", "Not allowed");
  return ok({ id: params.id, deleted: true });
}
