"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Clock, Trophy } from "lucide-react";
import { Card, CardBody, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Input } from "@/components/ui/Input";

export type QuizQuestion = {
  id: string;
  type: "MULTIPLE_CHOICE" | "TRUE_FALSE" | "IDENTIFICATION" | "SCENARIO";
  prompt: string;
  options?: string[];
  correct?: number[]; // indexes of correct options
  answerKey?: string; // comma-separated for IDENTIFICATION
  explanation?: string;
};

export type Quiz = {
  id: string;
  title: string;
  description: string;
  passingScore: number;
  timeLimitSec: number;
  questions: QuizQuestion[];
};

export function QuizRunner({ quiz }: { quiz: Quiz }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(quiz.timeLimitSec);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  useEffect(() => {
    if (secondsLeft === 0) setSubmitted(true);
  }, [secondsLeft]);

  const q = quiz.questions[step];

  const score = useMemo(() => {
    let correct = 0;
    for (const question of quiz.questions) {
      const a = answers[question.id];
      if (question.type === "IDENTIFICATION") {
        const accepted = (question.answerKey ?? "").toLowerCase().split(",").map((s) => s.trim());
        if (typeof a === "string" && accepted.some((x) => x && a.toLowerCase().includes(x))) {
          correct++;
        }
      } else if (question.correct && typeof a === "number") {
        if (question.correct.includes(a)) correct++;
      }
    }
    return Math.round((correct / quiz.questions.length) * 100);
  }, [answers, quiz.questions]);

  const passed = score >= quiz.passingScore;

  if (submitted) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardBody className="text-center">
          <div
            className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${
              passed ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
            }`}
          >
            <Trophy className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-2xl font-bold">
            {passed ? "Congratulations — you passed!" : "Not quite there yet"}
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            Your score: <span className="font-semibold">{score}%</span> · Passing:{" "}
            {quiz.passingScore}%
          </p>

          <Progress value={score} className="mt-5 mx-auto max-w-sm" />

          <div className="mt-6 flex justify-center gap-3">
            {passed ? (
              <Link href="/certificates">
                <Button>View certificate</Button>
              </Link>
            ) : (
              <Button onClick={() => { setSubmitted(false); setStep(0); setAnswers({}); setSecondsLeft(quiz.timeLimitSec); }}>
                Retake quiz
              </Button>
            )}
            <Link href="/dashboard">
              <Button variant="outline">Back to dashboard</Button>
            </Link>
          </div>

          <div className="mt-8 space-y-3 text-left">
            <h3 className="text-sm font-semibold">Review</h3>
            {quiz.questions.map((question, i) => {
              const a = answers[question.id];
              let isCorrect = false;
              if (question.type === "IDENTIFICATION") {
                const accepted = (question.answerKey ?? "").toLowerCase().split(",").map((s) => s.trim());
                isCorrect = typeof a === "string" && accepted.some((x) => x && a.toLowerCase().includes(x));
              } else if (question.correct && typeof a === "number") {
                isCorrect = question.correct.includes(a);
              }
              return (
                <div key={question.id} className="rounded-xl border border-ink-100 p-3 dark:border-ink-800">
                  <p className="text-sm font-medium">
                    {i + 1}. {question.prompt}{" "}
                    <Badge tone={isCorrect ? "success" : "danger"}>
                      {isCorrect ? "Correct" : "Incorrect"}
                    </Badge>
                  </p>
                  {question.explanation && (
                    <p className="mt-1 text-xs text-ink-500">{question.explanation}</p>
                  )}
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-ink-900 dark:text-ink-50">{quiz.title}</h1>
          <p className="text-sm text-ink-500">{quiz.description}</p>
        </div>
        <Badge tone={secondsLeft < 120 ? "danger" : "default"} className="px-3 py-1">
          <Clock className="h-3.5 w-3.5" />
          {Math.floor(secondsLeft / 60)
            .toString()
            .padStart(2, "0")}
          :{(secondsLeft % 60).toString().padStart(2, "0")}
        </Badge>
      </div>

      <Progress value={((step + 1) / quiz.questions.length) * 100} className="mb-4" />

      <Card>
        <CardHeader>
          <CardDescription>
            Question {step + 1} of {quiz.questions.length}
          </CardDescription>
          <CardTitle className="mt-2 text-lg leading-relaxed">{q.prompt}</CardTitle>
        </CardHeader>
        <CardBody className="space-y-3">
          {q.type === "IDENTIFICATION" ? (
            <Input
              placeholder="Your answer"
              value={(answers[q.id] as string) ?? ""}
              onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
            />
          ) : (
            (q.options ?? []).map((opt, i) => {
              const selected = answers[q.id] === i;
              return (
                <button
                  key={i}
                  onClick={() => setAnswers({ ...answers, [q.id]: i })}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                    selected
                      ? "border-brand-500 bg-brand-50 text-brand-800 dark:bg-brand-900/30 dark:text-brand-100"
                      : "border-ink-200 hover:border-brand-300 dark:border-ink-700"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full border text-xs font-bold ${
                      selected ? "border-brand-500 bg-brand-500 text-white" : "border-ink-300 text-ink-500"
                    }`}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })
          )}
        </CardBody>
      </Card>

      <div className="mt-4 flex items-center justify-between">
        <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          <ChevronLeft className="h-4 w-4" /> Previous
        </Button>
        {step < quiz.questions.length - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)} disabled={answers[q.id] === undefined}>
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={() => setSubmitted(true)} disabled={answers[q.id] === undefined}>
            Submit
          </Button>
        )}
      </div>
    </div>
  );
}
