// Design tokens lifted from the 罚单急救包 design canvas (罚单急救包.dc.html).
// Centralised so screens stay pixel-consistent.

export const C = {
  // surfaces
  page: "#ECE0D2",
  app: "#FBF6F0",
  card: "#FFFFFF",
  coachBg: "#F4ECE2",

  // text
  ink: "#2A241F",
  ink2: "#4A423B",
  ink3: "#5A524A",
  muted: "#A0948A",
  muted2: "#8C8178",
  muted3: "#B0A498",

  // accent (terracotta)
  accent: "#E0734E",
  accentDark: "#B5512F",
  accentSoft: "#FBEAE1",
  accentSoftBorder: "#F3CDB9",

  // green (sage / success / nolo)
  green: "#5F9B82",
  greenInk: "#3F7A62",
  greenInk2: "#2F6B52",
  greenSoft: "#E7F1EC",
  greenSoft2: "#EBF3EE",
  greenBorder: "#9CCBB4",
  greenPill: "#D6EADF",

  // amber (insurance / "要开庭")
  amberSoft: "#F8EFDF",
  amberBorder: "#ECD9B6",
  amberInk: "#7A5E2E",

  // hint-big dashed
  hintBig: "#FFF6EF",
  hintBigBorder: "#E8B999",
  hintBigInk: "#7A4E36",

  // borders / hairlines
  border: "#EFE6DC",
  border2: "#EBDFD2",
  hairline: "#F4ECE2",
  border3: "#EAE0D5",
  border4: "#E9DFD3",
} as const;

export const FONT =
  "'Nunito','Noto Sans SC',-apple-system,BlinkMacSystemFont,sans-serif";

export const cardShadow = "0 4px 18px rgba(80,55,30,0.05)";
export const actionBarBg =
  "linear-gradient(to top,#FBF6F0 70%,rgba(251,246,240,0))";
