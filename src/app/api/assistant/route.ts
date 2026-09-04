import { NextRequest } from "next/server";
import { z } from "zod";
import { fail, ok } from "@/lib/api";
import { requireSession } from "@/lib/auth";
import { courses, enrollments } from "@/lib/mockData";

export const runtime = "nodejs";

const Schema = z.object({
  message: z.string().min(1).max(2000),
});

// POST /api/assistant
// Grounded, catalog-aware assistant. When ANTHROPIC_API_KEY is configured,
// forwards the message plus catalog context to the Claude API. Without a key,
// falls back to a heuristic canned reply so the demo remains usable offline.
export async function POST(req: NextRequest) {
  const session = await requireSession();
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid_input", parsed.error.message);

  const key = process.env.ANTHROPIC_API_KEY;
  const model = process.env.AI_MODEL ?? "claude-sonnet-4-6";

  const catalogSummary = courses
    .slice(0, 8)
    .map((c) => `- ${c.title} (${c.category}${c.isMandatory ? ", mandatory" : ""})`)
    .join("\n");

  const enrollmentSummary = enrollments
    .map((e) => {
      const c = courses.find((x) => x.id === e.courseId);
      return c ? `- ${c.title}: ${e.status}, ${e.progress}%` : null;
    })
    .filter(Boolean)
    .join("\n");

  if (!key) {
    return ok({
      reply: heuristicReply(parsed.data.message, {
        catalogSummary,
        enrollmentSummary,
      }),
      grounded: true,
      model: "offline-heuristic",
    });
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: 512,
        system: [
          "You are Lumen, the AI learning assistant embedded in an enterprise LMS.",
          "Answer using ONLY the provided catalog and enrollment context.",
          "If the answer is not in the context, say so and suggest what to browse instead.",
          "Be concise, use short paragraphs, and never invent course names.",
          "",
          `The user is ${session.email}.`,
          "Catalog highlights:",
          catalogSummary,
          "",
          "Their enrollments:",
          enrollmentSummary,
        ].join("\n"),
        messages: [{ role: "user", content: parsed.data.message }],
      }),
    });
    const data = (await res.json()) as {
      content?: Array<{ type: string; text?: string }>;
    };
    const reply =
      data.content?.find((c) => c.type === "text")?.text ??
      "I don't have an answer for that yet — try browsing the catalog.";
    return ok({ reply, grounded: true, model });
  } catch (e) {
    return ok({
      reply:
        "I couldn't reach the model right now. Please try again in a moment.",
      grounded: false,
      model,
    });
  }
}

function heuristicReply(
  q: string,
  ctx: { catalogSummary: string; enrollmentSummary: string },
) {
  const lower = q.toLowerCase();
  if (lower.includes("required") || lower.includes("mandatory") || lower.includes("compliance")) {
    return [
      "You have the following mandatory items on your plate:",
      "",
      ctx.enrollmentSummary || "(no active enrollments)",
      "",
      "Complete the ones marked ASSIGNED or IN_PROGRESS before their due dates.",
    ].join("\n");
  }
  if (lower.includes("path") || lower.includes("career") || lower.includes("role")) {
    return "Try the IT New Hire Path or the Manager Development track from the Learning Paths page — both are grounded in your role.";
  }
  if (lower.includes("policy") || lower.includes("aup") || lower.includes("acceptable use")) {
    return "The Acceptable Use Policy sits inside the Cybersecurity Awareness 2025 course, module 2. In short: use company resources responsibly, protect confidential data, and report suspected incidents to security@acme.com.";
  }
  if (lower.includes("quiz") || lower.includes("test")) {
    return "I can generate a practice quiz for you. Open the Cybersecurity Awareness course and hit 'Knowledge check' — I'll shuffle 5 fresh questions from the topic.";
  }
  return [
    "Here's what I know from your company catalog:",
    "",
    ctx.catalogSummary,
    "",
    "Ask about a specific topic (phishing, GDPR, onboarding) and I'll point you to the right course.",
  ].join("\n");
}
