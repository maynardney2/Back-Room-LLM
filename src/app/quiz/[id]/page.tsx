import { AppShell } from "@/components/layout/AppShell";
import { QuizRunner } from "@/components/quiz/QuizRunner";

const SAMPLE_QUIZ = {
  id: "q1",
  title: "Cybersecurity Awareness — Final Assessment",
  description: "8 questions · 80% to pass · 15 minutes",
  passingScore: 80,
  timeLimitSec: 900,
  questions: [
    {
      id: "q1",
      type: "MULTIPLE_CHOICE" as const,
      prompt: "Which of the following is most likely a phishing email?",
      options: [
        "An internal newsletter from your CEO sent to all-hands@",
        "An email demanding you 'urgently verify your account' via a shortened link",
        "A meeting invite from a colleague with whom you spoke earlier",
        "A Teams notification you missed a chat",
      ],
      correct: [1],
      explanation:
        "Urgency + suspicious links are classic phishing markers. Always verify out-of-band.",
    },
    {
      id: "q2",
      type: "TRUE_FALSE" as const,
      prompt: "Reusing your work password on personal sites is acceptable if the site uses HTTPS.",
      options: ["True", "False"],
      correct: [1],
      explanation:
        "Never reuse credentials. Compromise on one site can cascade across services.",
    },
    {
      id: "q3",
      type: "IDENTIFICATION" as const,
      prompt: "Name the second factor we require alongside your password.",
      answerKey: "MFA, Microsoft Authenticator, authenticator",
      explanation: "We use Microsoft Authenticator app push as the required second factor.",
    },
    {
      id: "q4",
      type: "SCENARIO" as const,
      prompt:
        "You receive a call from someone claiming to be from IT asking for your password to 'fix your VPN'. What do you do?",
      options: [
        "Provide the password — IT is trusted",
        "Refuse and report the call to security@acme.com",
        "Provide a partial password to verify them",
        "Hang up and ignore",
      ],
      correct: [1],
      explanation: "IT will never ask for your password. Always report suspected social engineering.",
    },
  ],
};

export default function QuizPage() {
  return (
    <AppShell>
      <QuizRunner quiz={SAMPLE_QUIZ} />
    </AppShell>
  );
}
