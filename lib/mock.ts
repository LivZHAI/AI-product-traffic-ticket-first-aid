import type { TicketFields } from "./types";

// Mock mode: when process.env.USE_MOCK === "1", API routes return canned
// content so the full demo runs with NO API calls. Flip to "0" + a valid
// ANTHROPIC_API_KEY to use the real model.
export const USE_MOCK = process.env.USE_MOCK === "1";

// Small artificial delay so loading states still show (feels like a real call).
export const mockDelay = (ms = 700) => new Promise((r) => setTimeout(r, ms));

// Returned by /api/extract in mock mode (the Atlanta sample citation).
export const MOCK_TICKET: TicketFields = {
  state: "Georgia (GA)",
  county_or_city: "Atlanta Municipal",
  violation: "超速 22 mph — 67 in a 45 · §40‑6‑181",
  court_date: "2026‑07‑15 · 9:00 AM",
  fine_amount: "≈ $235",
  court_appearance_required: "是 Yes",
  prior_tickets: "无 None",
};
