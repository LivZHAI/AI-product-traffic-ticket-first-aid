// ---- Ticket extraction (vision OCR / manual) ----
export interface TicketFields {
  state: string;
  county_or_city: string;
  violation: string;
  court_date: string;
  fine_amount: string;
  court_appearance_required: string;
  prior_tickets: string;
  goal?: string;
}

// ---- Home "extracted info" rows ----
export interface ExtractedRow {
  label_zh: string;
  label_en: string;
  value: string;
  sub?: string;
  alert?: boolean; // render value in warning color (e.g. Must appear: Yes)
}

// ---- Analysis (output of /api/analyze) ----
export interface AnalysisOption {
  title_zh: string;
  title_en: string;
  badge: string; // pill label, e.g. 会记分 / 值得了解
  tone: "red" | "amber" | "green";
  body: string; // supports **bold**, `code`, ~~red-bold~~
  highlight?: boolean; // green highlighted card (nolo)
}

export interface ChecklistItem {
  id: string;
  text: string;
  en: string;
}

export interface QuestionItem {
  zh: string;
  en: string;
}

export interface AnalysisData {
  locationLabel: string; // "Atlanta · 超速 Speeding"
  stageIndex: number; // active stage, 0-based, against STAGES
  summary: string; // M1, rich text
  fine: string; // "≈ $235"
  points: string; // "3"
  insurance: string; // M2 insurance callout, rich text
  options: AnalysisOption[]; // M3
  checklist: ChecklistItem[]; // M4
  questions: QuestionItem[]; // M5
}

export const STAGES = ["收到罚单", "决定如何应对", "出庭 / 缴费", "结案"];

// ---- Court Coach scripted beats ----
export type Beat =
  | { type: "official"; role: string; en: string; zh: string }
  | { type: "hint"; zh: string }
  | { type: "hint-big"; zh: string }
  | { type: "choice"; prompt: string; options: { label: string; note: string }[] };
