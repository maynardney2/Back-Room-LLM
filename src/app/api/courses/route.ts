import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, getPagination, ok, paginated } from "@/lib/api";
import { requireSession, can } from "@/lib/auth";
import { courses } from "@/lib/mockData";

export const runtime = "nodejs";

// GET /api/courses?category=&q=&mandatory=&page=&pageSize=
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").toLowerCase();
  const category = url.searchParams.get("category");
  const mandatory = url.searchParams.get("mandatory");

  let items = courses;
  if (q) items = items.filter((c) => (c.title + c.summary + c.tags.join(" ")).toLowerCase().includes(q));
  if (category) items = items.filter((c) => c.category === category);
  if (mandatory === "true") items = items.filter((c) => c.isMandatory);

  const { page, pageSize, skip, take } = getPagination(url);
  return paginated(items.slice(skip, skip + take), items.length, page, pageSize);
}

const CreateCourseSchema = z.object({
  title: z.string().min(3),
  summary: z.string().min(5),
  category: z.string().min(2),
  isMandatory: z.boolean().default(false),
  passingScore: z.number().min(0).max(100).default(80),
});

// POST /api/courses
export async function POST(req: NextRequest) {
  const session = await requireSession();
  if (!can(session.role, "course.write.own") && !can(session.role, "course.*")) {
    return fail(403, "forbidden", "You can't create courses");
  }
  const body = await req.json().catch(() => null);
  const parsed = CreateCourseSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);
  // In production: prisma.course.create({ data: { ...parsed.data, authorId: session.id } });
  return ok({ id: "c_new", ...parsed.data }, { status: 201 });
}
