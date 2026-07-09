import type {
  AnalysisData,
  Beat,
  ChecklistItem,
  ExtractedRow,
} from "./types";

// The Atlanta speeding-citation demo content, lifted verbatim from the design.
// Used as the Home seed, the /api/analyze fallback, and the Coach script.

export const SAMPLE_FILE = "citation_atlanta.jpg";
export const SAMPLE_COURT = "City of Atlanta Municipal Court";

export const SAMPLE_ROWS: ExtractedRow[] = [
  { label_zh: "州", label_en: "State", value: "Georgia (GA)" },
  { label_zh: "法院", label_en: "Court", value: "Atlanta Municipal" },
  {
    label_zh: "违章",
    label_en: "Violation",
    value: "超速 22 mph",
    sub: "67 in a 45 · §40‑6‑181",
  },
  { label_zh: "开庭日", label_en: "Court date", value: "2026‑07‑15 · 9:00 AM" },
  { label_zh: "罚款", label_en: "Fine", value: "≈ $235" },
  { label_zh: "须出庭", label_en: "Must appear", value: "是 Yes", alert: true },
  { label_zh: "既往记录", label_en: "Prior", value: "无 None" },
];

export const SAMPLE_GOAL =
  "尽量**减少记分和保险上涨**，用最低成本处理这张罚单";

export const SAMPLE_CHECKLIST: ChecklistItem[] = [
  { id: "c1", text: "带好罚单原件和驾照", en: "Bring citation + driver’s license" },
  {
    id: "c2",
    text: "提前确认开庭时间地点，预留交通时间",
    en: "Confirm court time & location, leave early",
  },
  {
    id: "c3",
    text: "想清楚你要练习的答辩（用本 App 模拟）",
    en: "Decide the plea you’ll practice",
  },
  { id: "c4", text: "准备整洁正式的着装", en: "Dress neatly and respectfully" },
  { id: "c5", text: "准备缴款方式（现金 / 卡）", en: "Bring a payment method" },
  {
    id: "c6",
    text: "如需要，提前联系检察官 / 公设辩护人",
    en: "Contact solicitor / public defender if needed",
  },
];

export const SAMPLE_ANALYSIS: AnalysisData = {
  locationLabel: "Atlanta · 超速 Speeding",
  stageIndex: 1,
  summary:
    "你在亚特兰大市区（Peachtree St NE）被警察以**超速**开了一张罚单：限速 45 mph 路段实测 **67 mph，超出 22 mph**，引用法条 `O.C.G.A. §40‑6‑181`。因为超速幅度较大，~~必须本人出庭（mandatory court appearance）~~，不能直接网上缴费了事。",
  fine: "≈ $235",
  points: "3",
  insurance:
    "**保险 Insurance：**记分后保费预计 **+$300–$600 / 年**，影响通常持续 2–3 年。GA 一年内累计 **15 分**可能被吊销驾照。这正是很多人想**避免记分**的原因。",
  options: [
    {
      title_zh: "认罪缴款",
      title_en: "Guilty",
      badge: "会记分",
      tone: "red",
      body: "**意思：**承认违章，缴清罚款。最省事，但通常**记 3 分 + 保险上涨**。适合不在意保费、只想快速了结的人。",
    },
    {
      title_zh: "不认罪",
      title_en: "Not guilty",
      badge: "要开庭",
      tone: "amber",
      body: "**意思：**要求正式审理，由你或律师辩护，警察需出庭作证。**有机会减轻或撤销**，但更花时间、可能需律师费。",
    },
    {
      title_zh: "不抗辩",
      title_en: "Nolo contendere",
      badge: "值得了解",
      tone: "green",
      highlight: true,
      body: "**意思：**不认罪也不辩护，但接受处罚。在**佐治亚**，符合条件的司机**每 5 年可用一次 nolo，常可避免记分**（仍需缴罚款）。\n~~⚠ 是否适用要向法院确认~~，并非人人都能用。",
    },
    {
      title_zh: "安全驾驶课",
      title_en: "Defensive driving",
      badge: "可减分",
      tone: "green",
      body: "**意思：**完成 GA 认证的安全驾驶课程，可向 DDS 申请**减最多 3 分**（每 5 年一次）。常与上面的选项配合使用。",
    },
  ],
  checklist: SAMPLE_CHECKLIST,
  questions: [
    { zh: "我是否符合 **nolo** 的条件？", en: "Am I eligible for nolo?" },
    { zh: "能否参加**安全驾驶课减分**？", en: "Defensive driving option?" },
    { zh: "罚款可以**分期**吗？", en: "Is a payment plan possible?" },
  ],
};

// The scripted hearing — 12 beats, lifted verbatim from the design.
export const SAMPLE_BEATS: Beat[] = [
  {
    type: "official",
    role: "书记员 Clerk",
    en: "Calling case TR‑4471 — The City of Atlanta versus the defendant. Please come forward.",
    zh: "书记员在叫你的案号。听到时起身，走到被告席（podium）站好。",
  },
  {
    type: "hint",
    zh: "进法庭先关手机、脱帽。轮到你时安静走到前面，面向法官。",
  },
  {
    type: "official",
    role: "法官 Judge",
    en: "Good morning. You’re charged with speeding — 67 in a 45 zone, 22 over the limit. Do you understand the charge?",
    zh: "法官在确认你是否听懂指控。这一步只是确认，不是让你认罪。",
  },
  {
    type: "choice",
    prompt: "你会怎么回答？",
    options: [
      {
        label: "Yes, Your Honor.（是的，法官大人）",
        note: "最常见、最稳妥的回答。",
      },
      {
        label: "Could you repeat that, please?（能再说一遍吗）",
        note: "没听清时可以礼貌请求重复，完全没问题。",
      },
    ],
  },
  {
    type: "official",
    role: "法官 Judge",
    en: "How do you plead — guilty, not guilty, or nolo contendere?",
    zh: "关键一步：法官在问你的“答辩”。下面解释这三个词分别意味着什么 ⬇",
  },
  {
    type: "hint-big",
    zh: "guilty / 认罪：承认违章，通常当场罚款并记分。\nnot guilty / 不认罪：要求开庭审理，由你或律师辩护。\nnolo contendere / 不抗辩：不认罪也不辩护，但接受处罚。在佐治亚，符合条件者每 5 年可用一次，常可避免记分。\n（以上只是解释，不替你决定。）",
  },
  {
    type: "choice",
    prompt: "练习：你想试着怎么答辩？",
    options: [
      {
        label: "I’d like to plead nolo contendere, Your Honor.",
        note: "你想了解 nolo 能否帮你避免记分。",
      },
      {
        label: "Not guilty, Your Honor.",
        note: "你想保留开庭辩护的权利。",
      },
      {
        label: "May I ask a question first, Your Honor?",
        note: "不确定时，可以先请求向法院确认。",
      },
    ],
  },
  {
    type: "hint",
    zh: "本次练习我们走 nolo 这条路，看看法庭接下来会怎么走。",
  },
  {
    type: "official",
    role: "检察官 Solicitor",
    en: "Your Honor, the State has no objection to a nolo plea. The defendant has no prior citations.",
    zh: "检察官（solicitor）表示不反对。你之前没有违章记录，这通常有帮助。",
  },
  {
    type: "official",
    role: "法官 Judge",
    en: "I’ll accept the nolo plea. The fine is $235. As this is your first nolo in five years, points will be withheld from your record.",
    zh: "法官接受了 nolo：需缴 $235 罚款，但因为是 5 年内首次 nolo，这次不记分。",
  },
  {
    type: "hint",
    zh: "真实情况里规则可能不同——务必向法院或律师确认 nolo 是否适用于你的具体情况。",
  },
  {
    type: "official",
    role: "法官 Judge",
    en: "You may pay the clerk on your way out. Court is adjourned for this case.",
    zh: "庭审结束。到书记员窗口缴费即可。",
  },
];
