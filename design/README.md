# 罚单急救包 · Traffic Ticket First Aid

A mobile-first bilingual (中文 / English) web app that helps Chinese-speaking
newcomers in the U.S. understand a traffic citation and prepare for court.

It's a narrow, focused MVP built around one flow:

1. **上传罚单 · Upload citation** — scan/enter the ticket details.
2. **中文分析 · Analysis in Chinese** — what the ticket means, where you are in
   the process, likely consequences & costs, common handling paths
   (guilty / not guilty / nolo contendere / defensive driving), and a
   pre-court checklist.
3. **法庭模拟 · Court practice** — a scripted hearing role-play where the app
   plays the clerk / judge / prosecutor in English, with live Chinese hint
   bubbles explaining each step.

The demo scenario is a real-world **Atlanta, Georgia** speeding citation.

> ⚖️ **This is general legal information and court-preparation support — not
> legal advice.** It does not create an attorney–client relationship. For
> case-specific advice, consult a licensed attorney. Uploaded photos are used
> only for the current session and are not stored.

## Run it

It's a single self-contained file — no build step, no server needed.

- **Open locally:** open `index.html` in any modern browser.
- **Host it free:** enable **GitHub Pages** (Settings → Pages → deploy from
  `main` / root) and share the link.

## Project structure

- `index.html` — the standalone, shareable application (self-contained, works offline).
- `罚单急救包.dc.html` — the editable source design (Design Component).
- `support.js` — runtime for the source design component.

To make changes, edit `罚单急救包.dc.html` and re-export `index.html`.

## Scope (today's MVP)

Intentionally narrow. **Not** included yet: real photo OCR, a live AI model,
accounts, payments, multi-state knowledge base, or a community forum. Those are
deliberate next steps, not gaps.

## Status

Prototype / demo. Content is illustrative and scripted for the Atlanta speeding
scenario; it is not a substitute for official court instructions or legal counsel.
