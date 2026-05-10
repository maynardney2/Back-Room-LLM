import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "lumen-lms",
    version: "0.1.0",
    time: new Date().toISOString(),
  });
}
