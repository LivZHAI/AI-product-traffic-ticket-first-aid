# 罚单急救包 · Traffic Ticket First Aid

A mobile-first, bilingual (中文 / English) web app that helps Chinese-speaking
newcomers in the U.S. understand a traffic citation and prepare for court. This web app was built
as a focused MVP around one narrow flow:

1. **上传罚单 · Upload citation** — scan a photo (Claude vision OCR) or enter the
   details by hand.
2. **中文分析 · Analysis in Chinese** — what the ticket means, where you are in
   the process, likely consequences & costs (fine / points / insurance), common
   handling paths (guilty / not guilty / nolo / defensive
   driving / pretrial), a pre-court checklist, and questions to ask the court.
3. **法庭模拟 · Court practice** — a scripted hearing role-play where the app
   plays clerk / judge / prosecutor in English, with live Chinese hint bubbles
   explaining each step. The demo scenario is a real-world **Atlanta, Georgia**
   speeding citation.

> ⚖️ **Heads-up!! General legal information and court-preparation support — not legal
> advice.** It does not create an attorney–client relationship. For
> case-specific advice, consult a licensed attorney. Uploaded photos are used
> only for the current session and are not stored.


## Stack

- **Next.js (App Router) + TypeScript** — a single-page mobile shell with three
  in-place screens (`app/page.tsx`, `app/components/*`).
- **Anthropic Claude** — `/api/analyze` (structured bilingual analysis) and
  `/api/extract` (vision OCR) in `app/api/*`.
- Design tokens and the Atlanta sample/fallback content live in `lib/`.


### Demo mode vs. live model

The app ships in **mock mode** so it runs with no API credits — every API route
returns the scripted Atlanta content. Configure in `.env.local`:

```
USE_MOCK=1                         # 1 = scripted demo data, 0 = call the real model
ANTHROPIC_API_KEY=sk-ant-...       # required when USE_MOCK=0
```

With `USE_MOCK=0` and a valid key, `/api/analyze` generates the analysis with
Claude (the Atlanta content remains an automatic fallback) and `/api/extract`
performs real OCR on uploaded ticket photos.

## Project layout

```
app/
  page.tsx              # mobile shell + screen state machine + loading overlay
  components/           # Home, Analysis, Coach, RichText
  api/analyze, extract  # Claude round-trips (with mock fallback)
lib/
  design.ts             # palette / tokens
  sample.ts             # Atlanta demo content (analysis, checklist, hearing beats)
  prompts.ts            # system prompts + JSON schemas
  types.ts
design/                 # original visual prototype (design source of truth)
```
