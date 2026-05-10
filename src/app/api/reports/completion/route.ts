import { NextRequest } from "next/server";
import { ok } from "@/lib/api";
import { completionByMonth, departmentMetrics } from "@/lib/mockData";

export const runtime = "nodejs";

// GET /api/reports/completion?from=&to=
export async function GET(_req: NextRequest) {
  return ok({
    completionByMonth,
    departmentMetrics,
    generatedAt: new Date().toISOString(),
  });
}
