"use client";

import { useRef, useState } from "react";
import { C, cardShadow, actionBarBg } from "@/lib/design";
import { RichText } from "./RichText";
import {
  SAMPLE_FILE,
  SAMPLE_COURT,
  SAMPLE_ROWS,
  SAMPLE_GOAL,
} from "@/lib/sample";
import type { ExtractedRow, TicketFields } from "@/lib/types";

async function fileToBase64(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  return dataUrl.split(",")[1] ?? "";
}

function ticketToRows(t: Partial<TicketFields>): ExtractedRow[] {
  return [
    { label_zh: "州", label_en: "State", value: t.state || "—" },
    { label_zh: "法院", label_en: "Court", value: t.county_or_city || "—" },
    { label_zh: "违章", label_en: "Violation", value: t.violation || "—" },
    { label_zh: "开庭日", label_en: "Court date", value: t.court_date || "—" },
    { label_zh: "罚款", label_en: "Fine", value: t.fine_amount || "—" },
    {
      label_zh: "须出庭",
      label_en: "Must appear",
      value: t.court_appearance_required || "—",
      alert: /yes|是/i.test(t.court_appearance_required || ""),
    },
    { label_zh: "既往记录", label_en: "Prior", value: t.prior_tickets || "—" },
  ];
}

export function Home({
  onAnalyze,
}: {
  onAnalyze: (payload: { rows: ExtractedRow[]; goal: string }) => void;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<ExtractedRow[]>(SAMPLE_ROWS);
  const [fileName, setFileName] = useState(SAMPLE_FILE);
  const [court, setCourt] = useState(SAMPLE_COURT);
  const [scanning, setScanning] = useState(false);
  const [manual, setManual] = useState(false);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanning(true);
    try {
      const imageBase64 = await fileToBase64(file);
      const res = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, mediaType: file.type }),
      });
      const data = await res.json();
      if (res.ok) {
        setRows(ticketToRows(data));
        setFileName(file.name);
        setCourt(data.county_or_city || court);
      }
    } catch {
      /* keep current rows */
    } finally {
      setScanning(false);
    }
  }

  return (
    <>
      {/* header */}
      <div style={{ flex: "0 0 auto", padding: "8px 22px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 13,
              background: C.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              boxShadow: "0 6px 14px rgba(224,115,78,0.32)",
            }}
          >
            🩹
          </div>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: "-0.3px" }}>
              罚单急救包
            </div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                color: C.muted,
                letterSpacing: "0.3px",
              }}
            >
              Traffic Ticket First Aid
            </div>
          </div>
        </div>
      </div>

      {/* scroll */}
      <div
        className="dc-scroll"
        style={{ flex: 1, overflowY: "auto", padding: "4px 18px 18px" }}
      >
        {/* disclaimer */}
        <div
          style={{
            background: C.accentSoft,
            border: `1px solid ${C.accentSoftBorder}`,
            borderRadius: 16,
            padding: "13px 15px",
            display: "flex",
            gap: 11,
            alignItems: "flex-start",
            marginBottom: 18,
          }}
        >
          <span style={{ fontSize: 17, lineHeight: 1.2 }}>⚖️</span>
          <div style={{ fontSize: 12.5, lineHeight: 1.6, color: "#6E4A38" }}>
            这是
            <b style={{ color: C.accentDark }}>法律信息与法庭准备工具，不是法律建议</b>
            ，也不构成律师—当事人关系。具体案件请咨询持照律师。你的照片仅用于本次分析，
            <b>不会被存储</b>。
          </div>
        </div>

        {/* upload card */}
        <SectionLabel>上传你的罚单 · Upload citation</SectionLabel>
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 20,
            padding: 16,
            boxShadow: cardShadow,
            marginBottom: 18,
          }}
        >
          <input
            ref={fileInput}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            style={{ display: "none" }}
            onChange={onFile}
          />
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div
              style={{
                flex: "0 0 78px",
                height: 98,
                borderRadius: 13,
                background:
                  "repeating-linear-gradient(135deg,#F3E9DF 0 9px,#FBF6F0 9px 18px)",
                border: `1px solid ${C.border2}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <span style={{ fontSize: 21 }}>📄</span>
              <span
                style={{
                  fontSize: 8.5,
                  fontFamily: "ui-monospace,monospace",
                  color: "#A89A8C",
                  textAlign: "center",
                  lineHeight: 1.3,
                }}
              >
                citation
                <br />
                photo
              </span>
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  background: C.greenSoft,
                  color: C.greenInk,
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "4px 9px",
                  borderRadius: 20,
                  marginBottom: 7,
                }}
              >
                {scanning ? "识别中… Scanning" : "✓ 已识别 Scanned"}
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>
                {fileName}
              </div>
              <div style={{ fontSize: 11.5, color: C.muted, marginTop: 2 }}>
                {court}
              </div>
              <div style={{ display: "flex", gap: 7, marginTop: 11 }}>
                <Pill onClick={() => fileInput.current?.click()}>重拍</Pill>
                <Pill onClick={() => setManual((m) => !m)}>
                  {manual ? "完成" : "手动输入"}
                </Pill>
              </div>
            </div>
          </div>
        </div>

        {/* extracted info */}
        <SectionLabel>识别到的信息 · Extracted info</SectionLabel>
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 20,
            padding: "4px 16px",
            boxShadow: cardShadow,
            marginBottom: 18,
          }}
        >
          {rows.map((r, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
                padding: "11px 0",
                borderBottom:
                  i < rows.length - 1 ? `1px solid ${C.hairline}` : "none",
              }}
            >
              <span style={{ fontSize: 12.5, color: C.muted, fontWeight: 600 }}>
                {r.label_zh} {r.label_en}
              </span>
              {manual ? (
                <input
                  value={r.value}
                  onChange={(e) =>
                    setRows((rs) =>
                      rs.map((x, j) =>
                        j === i ? { ...x, value: e.target.value } : x,
                      ),
                    )
                  }
                  style={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    textAlign: "right",
                    border: `1px solid ${C.border3}`,
                    borderRadius: 8,
                    padding: "4px 8px",
                    maxWidth: 180,
                    fontFamily: "inherit",
                    color: C.ink,
                  }}
                />
              ) : (
                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    textAlign: "right",
                    color: r.alert ? C.accentDark : C.ink,
                  }}
                >
                  {r.value}
                  {r.sub && (
                    <>
                      <br />
                      <span
                        style={{ fontSize: 11, color: C.muted, fontWeight: 600 }}
                      >
                        {r.sub}
                      </span>
                    </>
                  )}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* goal */}
        <SectionLabel>你的目标 · Your goal</SectionLabel>
        <div
          style={{
            background: C.greenSoft,
            border: `1px solid ${C.greenBorder}`,
            borderRadius: 18,
            padding: "13px 15px",
            display: "flex",
            gap: 10,
            alignItems: "center",
            marginBottom: 6,
          }}
        >
          <span style={{ fontSize: 17 }}>🎯</span>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: C.greenInk,
              lineHeight: 1.5,
            }}
          >
            <RichText text={SAMPLE_GOAL} />
          </div>
        </div>
      </div>

      {/* action bar */}
      <div
        style={{
          flex: "0 0 auto",
          padding: "13px 18px calc(13px + env(safe-area-inset-bottom))",
          background: actionBarBg,
          borderTop: `1px solid #F0E7DD`,
        }}
      >
        <button
          onClick={() => onAnalyze({ rows, goal: SAMPLE_GOAL })}
          style={{
            display: "block",
            width: "100%",
            background: C.accent,
            color: "#fff",
            textAlign: "center",
            fontSize: 16,
            fontWeight: 800,
            padding: 16,
            border: "none",
            borderRadius: 16,
            cursor: "pointer",
            fontFamily: "inherit",
            boxShadow: "0 8px 20px rgba(224,115,78,0.34)",
          }}
        >
          用中文分析这张罚单 →
        </button>
        <div
          style={{
            textAlign: "center",
            fontSize: 10.5,
            color: C.muted3,
            marginTop: 8,
          }}
        >
          🔒 照片仅用于本次分析，不会被存储
        </div>
      </div>
    </>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontSize: 13,
        fontWeight: 700,
        color: C.muted2,
        margin: "0 4px 9px",
      }}
    >
      {children}
    </div>
  );
}

function Pill({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        textAlign: "center",
        fontSize: 11,
        fontWeight: 700,
        color: C.muted2,
        background: "transparent",
        border: `1px solid ${C.border3}`,
        borderRadius: 9,
        padding: "6px 0",
        cursor: "pointer",
        fontFamily: "inherit",
      }}
    >
      {children}
    </button>
  );
}
