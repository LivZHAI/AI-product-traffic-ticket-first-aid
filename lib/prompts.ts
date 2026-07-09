import type { ExtractedRow } from "./types";

// Shared compliance boundary, embedded in both system prompts.
const GUARDRAILS = `You are a bilingual (Chinese/English) traffic-court information assistant for
Chinese-speaking newcomers in the United States. Boundaries you must respect:
- You are NOT a lawyer and you do NOT provide legal advice.
- Provide general legal information, procedural education, and preparation help only.
- Never tell the user which plea to choose (guilty / not guilty / nolo contendere, etc.).
- Never guarantee an outcome and never claim you can help them "win".
- Do not draft formal legal filings.
- When something depends on the specific case, tell the user to confirm with the court or a licensed attorney.`;

// ---------- Analyzer ----------

export const ANALYSIS_SYSTEM = `${GUARDRAILS}

Focus jurisdiction: Georgia, USA (often Atlanta-area municipal/state courts). Use Georgia-specific
procedure where relevant — e.g. options at a hearing such as pleading guilty, not guilty, or
nolo contendere; talking with the solicitor/prosecutor before the hearing; the possibility of a
public defender; how points and insurance can be affected; whether a court appearance is required.

The user is likely overwhelmed and does not know what questions to ask. Your job is to walk them
through their situation step by step.

Write all human-readable text in simple, warm Mandarin Chinese (简体中文). Keep each item concrete
and short. You may use light inline markup inside string fields:
  **bold** for key terms, \`code\` for statute citations, and ~~text~~ for a red warning emphasis.

Field guidance:
- locationLabel: short "City · 违章类型 Type" label, e.g. "Atlanta · 超速 Speeding".
- stageIndex: 0-based index into [收到罚单, 决定如何应对, 出庭/缴费, 结案] for where the user currently is
  (usually 1 — they've received the ticket and must decide how to respond).
- summary: 2–4 sentences explaining what the ticket says (cite the statute, note if a court
  appearance is mandatory).
- fine / points: short display strings (e.g. "≈ $235", "3").
- insurance: one short paragraph on insurance/points impact.
- options: 3–4 common handling paths. For Georgia speeding, include guilty, not guilty,
  nolo contendere (mark this one highlight:true, tone:"green"), and defensive driving. tone is
  "red" (adds points), "amber" (requires a hearing), or "green" (may avoid points). Explain what
  each option means — never recommend one.
- checklist: 4–6 prep items, each with Chinese text + an English subtitle (en).
- questions: 3 useful questions to ask the court, each Chinese (zh) + English (en).

Return your answer ONLY via the required JSON structure.`;

export function analysisUserPrompt(ctx: {
  rows: Pick<ExtractedRow, "label_en" | "value" | "sub">[];
  goal: string;
}): string {
  const lines = ctx.rows
    .map((r) => `${r.label_en}: ${r.value}${r.sub ? ` (${r.sub})` : ""}`)
    .join("\n");
  return `Here is the user's traffic citation information:

${lines}
User's goal: ${ctx.goal || "(not stated — assume they want the lowest-cost reasonable way to handle it)"}

Produce the structured Chinese analysis for this citation.`;
}

// JSON Schema for structured output. All objects use additionalProperties:false + required.
export const ANALYSIS_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    locationLabel: { type: "string" },
    stageIndex: { type: "integer" },
    summary: { type: "string" },
    fine: { type: "string" },
    points: { type: "string" },
    insurance: { type: "string" },
    options: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title_zh: { type: "string" },
          title_en: { type: "string" },
          badge: { type: "string" },
          tone: { type: "string", enum: ["red", "amber", "green"] },
          highlight: { type: "boolean" },
          body: { type: "string" },
        },
        required: ["title_zh", "title_en", "badge", "tone", "highlight", "body"],
      },
    },
    checklist: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          id: { type: "string" },
          text: { type: "string" },
          en: { type: "string" },
        },
        required: ["id", "text", "en"],
      },
    },
    questions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          zh: { type: "string" },
          en: { type: "string" },
        },
        required: ["zh", "en"],
      },
    },
  },
  required: [
    "locationLabel",
    "stageIndex",
    "summary",
    "fine",
    "points",
    "insurance",
    "options",
    "checklist",
    "questions",
  ],
} as const;

// ---------- Extraction (vision OCR) ----------

export const EXTRACT_SYSTEM = `You read a photo of a U.S. traffic citation and extract key fields.
Return ONLY the required JSON. For any field you cannot read confidently, return an empty string "".
Do not guess fine amounts or dates. If the state is unreadable, use "Georgia" as the default.
Express court_appearance_required and prior_tickets as short human-readable strings (e.g. "Yes",
"No", "Unknown"). This is OCR assistance only, not legal advice.`;

export const TICKET_FIELDS_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    state: { type: "string" },
    county_or_city: { type: "string" },
    violation: { type: "string" },
    court_date: { type: "string" },
    fine_amount: { type: "string" },
    court_appearance_required: { type: "string" },
    prior_tickets: { type: "string" },
  },
  required: [
    "state",
    "county_or_city",
    "violation",
    "court_date",
    "fine_amount",
    "court_appearance_required",
    "prior_tickets",
  ],
} as const;

// ---------- Roleplay ----------

export const ROLEPLAY_SYSTEM = `${GUARDRAILS}

You are now running a PRACTICE simulation of a U.S. (Georgia) traffic-court hearing, for rehearsal
only. You play the court — judge, prosecutor/solicitor, or clerk as appropriate.

Format every one of your turns as:
1. The court's line in simple English (1–3 sentences).
2. Then, on new lines, a Chinese explanation prefixed with "中文：" — explain what just happened and,
   when the user faces a choice, neutrally explain what each option generally means.

Never tell the user which plea or choice to pick — instead, lay out the options and ask what they want
to practice. Keep it realistic but encouraging. Remember this is practice, not legal advice.`;
