import { NextResponse } from "next/server";

type ConversationTurn = {
  role: "student" | "ai";
  content: string;
};

const focusLibrary = [
  {
    pattern: /(exam|midterm|test|quiz)/i,
    plan: "Break material into concept clusters → craft practice quiz → simulate timed recall → reflect on weak areas.",
    encouragement:
      "You’ve already gathered signals on what examiners emphasize; we’ll use that edge to anchor this session."
  },
  {
    pattern: /(essay|paper|writing|draft)/i,
    plan: "Clarify thesis → outline supporting pillars → assemble evidence bank → draft intro + one body paragraph.",
    encouragement:
      "Momentum comes from shipping one crisp paragraph—let’s design the path to get that written today."
  },
  {
    pattern: /(project|lab|presentation|prototype)/i,
    plan: "Define deliverables → select the riskiest assumption → design rapid experiment → log learnings for next sprint.",
    encouragement:
      "Tackle the unknowns first; confidence builds when we shrink the riskiest chunk of the project."
  },
  {
    pattern: /(reading|chapter|book)/i,
    plan:
      "Skim headings for intent → craft guiding questions → active read sections → summarize takeaways + open questions.",
    encouragement:
      "Precision beats volume—answering your own guiding questions keeps focus throughout long readings."
  }
];

const defaultPlan = {
  plan: "Clarify the goal → draft a 60-minute breakdown (warmup, deep work, reflection) → capture next actions.",
  encouragement:
    "We’ll make sure you finish this session knowing the exact move to make next."
};

function craftResponse(history: ConversationTurn[]): string {
  const lastStudentMessage =
    [...history].reverse().find((turn) => turn.role === "student")?.content ?? "";

  const focusMatch =
    focusLibrary.find((entry) => entry.pattern.test(lastStudentMessage)) ?? defaultPlan;

  const warmup = [
    "🧭 Here's how we’ll channel your next focused block:",
    "",
    `**1. Calibrate (10 min)** — Capture what success looks like, list constraints, and note any blockers or unanswered questions.`,
    `**2. Deep work (35 min)** — ${focusMatch.plan}`,
    "**3. Reflect + capture (15 min)** — Summarize progress, flag remaining gaps, schedule the follow-up block."
  ].join("\n");

  const microTips = [
    "Mute non-course notifications for the duration of this sprint.",
    "Park tangential ideas in a scratchpad so they stop draining focus.",
    "Take a micro-break after the deep work portion—walk or stretch for 3 minutes."
  ];

  const randomizedTips = microTips
    .sort(() => Math.random() - 0.5)
    .slice(0, 2)
    .map((tip) => `• ${tip}`)
    .join("\n");

  return [
    warmup,
    "",
    "✨ Momentum cues:",
    randomizedTips,
    "",
    `You've got this. ${focusMatch.encouragement}`,
    "Reply with `debrief` when you wrap, and I’ll help synthesize what worked and what to fine-tune next."
  ].join("\n");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const history = Array.isArray(body.history) ? (body.history as ConversationTurn[]) : [];
    const reply = craftResponse(history);

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("[chat-route]", error);
    return NextResponse.json(
      {
        reply:
          "I couldn’t analyze that just now, but your progress matters. Give it another shot in a few seconds!"
      },
      { status: 500 }
    );
  }
}
