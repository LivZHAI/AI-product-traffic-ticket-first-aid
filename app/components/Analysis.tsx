"use client";

import { useState } from "react";
import { C, cardShadow, actionBarBg } from "@/lib/design";
import { RichText } from "./RichText";
import { STAGES, type AnalysisData, type AnalysisOption } from "@/lib/types";

function badgeStyle(o: AnalysisOption): React.CSSProperties {
  const map = {
    red: { color: C.accentDark, background: C.accentSoft },
    amber: { color: C.amberInk, background: C.amberSoft },
    green: { color: C.greenInk, background: o.highlight ? C.greenPill : C.greenSoft },
  } as const;
  return {
    fontSize: 10,
    fontWeight: 800,
    padding: "3px 8px",
    borderRadius: 20,
    ...map[o.tone],
  };
}

export function Analysis({
  data,
  onBack,
  onCoach,
}: {
  data: AnalysisData;
  onBack: () => void;
  onCoach: () => void;
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const done = data.checklist.filter((c) => checked[c.id]).length;

  return (
    <>
      {/* header */}
      <div
        style={{
          flex: "0 0 auto",
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "8px 18px 12px",
        }}
      >
        <BackButton onClick={onBack} />
        <div>
          <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.3px" }}>
            分析结果 Analysis
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.muted }}>
            {data.locationLabel}
          </div>
        </div>
      </div>

      {/* scroll */}
      <div
        className="dc-scroll"
        style={{ flex: 1, overflowY: "auto", padding: "4px 18px 18px" }}
      >
        {/* stage stepper */}
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 18,
            padding: "15px 16px",
            boxShadow: cardShadow,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: C.muted2,
              marginBottom: 13,
            }}
          >
            你现在在哪一步 · Where you are
          </div>
          <div style={{ display: "flex", alignItems: "flex-start" }}>
            {STAGES.map((label, i) => {
              const stDone = i < data.stageIndex;
              const active = i === data.stageIndex;
              return (
                <Stage
                  key={i}
                  label={label}
                  done={stDone}
                  active={active}
                  index={i}
                  connectorFilled={i < data.stageIndex}
                  showConnector={i < STAGES.length - 1}
                />
              );
            })}
          </div>
        </div>

        {/* M1 */}
        <ModuleHead n={1}>这张罚单在说什么</ModuleHead>
        <div
          style={{
            ...cardBox,
            marginBottom: 18,
            fontSize: 13.5,
            lineHeight: 1.7,
            color: C.ink2,
          }}
        >
          <RichText text={data.summary} />
        </div>

        {/* M2 */}
        <ModuleHead n={2}>可能的影响与费用</ModuleHead>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 11,
          }}
        >
          <Stat label="罚款 Fine" value={data.fine} />
          <Stat label="记分 Points" value={data.points} unit="分" alert />
        </div>
        <div
          style={{
            background: C.amberSoft,
            border: `1px solid ${C.amberBorder}`,
            borderRadius: 16,
            padding: "14px 15px",
            marginBottom: 8,
            display: "flex",
            gap: 11,
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: 16 }}>📈</span>
          <div style={{ fontSize: 12.5, lineHeight: 1.6, color: C.amberInk }}>
            <RichText text={data.insurance} />
          </div>
        </div>

        {/* M3 */}
        <div style={{ marginTop: 18 }}>
          <ModuleHead n={3}>常见处理路径</ModuleHead>
        </div>
        <div
          style={{
            fontSize: 11.5,
            color: C.muted,
            margin: "-2px 2px 11px",
            lineHeight: 1.5,
          }}
        >
          以下只是解释每个选项通常意味着什么，<b>不替你决定</b>。
        </div>
        {data.options.map((o, i) => (
          <div
            key={i}
            style={{
              background: o.highlight ? C.greenSoft2 : C.card,
              border: o.highlight
                ? `1.5px solid ${C.greenBorder}`
                : `1px solid ${C.border}`,
              borderRadius: 16,
              padding: "14px 15px",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 7,
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: o.highlight ? C.greenInk2 : C.ink,
                }}
              >
                {o.title_zh} · {o.title_en}
              </div>
              <div style={badgeStyle(o)}>{o.badge}</div>
            </div>
            <div
              style={{
                fontSize: 12.5,
                lineHeight: 1.6,
                color: o.highlight ? "#3C5C4D" : C.ink3,
              }}
            >
              <RichText text={o.body} />
            </div>
          </div>
        ))}

        {/* M4 checklist */}
        <div style={{ marginTop: 18 }}>
          <ModuleHead n={4} right={`${done}/${data.checklist.length}`}>
            上庭前准备清单
          </ModuleHead>
        </div>
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 18,
            padding: "6px 14px",
            boxShadow: cardShadow,
            marginBottom: 18,
          }}
        >
          {data.checklist.map((item, i) => {
            const isDone = !!checked[item.id];
            return (
              <div
                key={item.id}
                onClick={() =>
                  setChecked((c) => ({ ...c, [item.id]: !c[item.id] }))
                }
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  padding: "12px 2px",
                  borderBottom:
                    i < data.checklist.length - 1
                      ? `1px solid ${C.hairline}`
                      : "none",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    flex: "0 0 22px",
                    height: 22,
                    borderRadius: 7,
                    marginTop: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 800,
                    color: "#fff",
                    background: isDone ? C.green : C.app,
                    border: isDone ? "none" : "1.5px solid #DFD3C5",
                  }}
                >
                  {isDone ? "✓" : ""}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      lineHeight: 1.5,
                      color: "#3A332D",
                    }}
                  >
                    {item.text}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: C.muted,
                      fontWeight: 600,
                      marginTop: 1,
                    }}
                  >
                    {item.en}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* M5 questions */}
        <ModuleHead n={5}>想问法院的问题</ModuleHead>
        <div
          style={{
            ...cardBox,
            marginBottom: 14,
            fontSize: 13,
            lineHeight: 1.9,
            color: C.ink2,
          }}
        >
          {data.questions.map((q, i) => (
            <div key={i}>
              💬 <RichText text={q.zh} />{" "}
              <i
                style={{ color: C.muted, fontStyle: "normal", fontSize: 11 }}
              >
                {q.en}
              </i>
            </div>
          ))}
        </div>

        <div
          style={{
            textAlign: "center",
            fontSize: 10.5,
            color: C.muted3,
            lineHeight: 1.6,
            padding: "0 10px",
          }}
        >
          ⚖️ 以上为一般法律信息，非法律建议，不构成律师—当事人关系。具体情况请咨询持照律师。
        </div>
      </div>

      {/* action bar */}
      <div
        style={{
          flex: "0 0 auto",
          padding: "13px 18px calc(13px + env(safe-area-inset-bottom))",
          background: actionBarBg,
          borderTop: "1px solid #F0E7DD",
        }}
      >
        <button
          onClick={onCoach}
          style={{
            width: "100%",
            background: C.ink,
            color: "#fff",
            textAlign: "center",
            fontSize: 15.5,
            fontWeight: 800,
            padding: 16,
            border: "none",
            borderRadius: 16,
            cursor: "pointer",
            fontFamily: "inherit",
            boxShadow: "0 8px 20px rgba(42,36,31,0.26)",
          }}
        >
          🎭 进入 5 分钟法庭模拟 →
        </button>
      </div>
    </>
  );
}

const cardBox: React.CSSProperties = {
  background: C.card,
  border: `1px solid ${C.border}`,
  borderRadius: 18,
  padding: "15px 16px",
  boxShadow: cardShadow,
};

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 36,
        height: 36,
        borderRadius: 11,
        background: C.card,
        border: `1px solid ${C.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 16,
        cursor: "pointer",
        color: C.muted2,
        fontFamily: "inherit",
      }}
    >
      ←
    </button>
  );
}

function ModuleHead({
  n,
  children,
  right,
}: {
  n: number;
  children: React.ReactNode;
  right?: string;
}) {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 2px 9px" }}
    >
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: 7,
          background: C.accent,
          color: "#fff",
          fontSize: 12,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {n}
      </div>
      <div style={{ fontSize: 14.5, fontWeight: 800 }}>{children}</div>
      {right && (
        <div
          style={{
            marginLeft: "auto",
            fontSize: 12,
            fontWeight: 800,
            color: C.green,
          }}
        >
          {right}
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  unit,
  alert,
}: {
  label: string;
  value: string;
  unit?: string;
  alert?: boolean;
}) {
  return (
    <div
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: 14,
      }}
    >
      <div style={{ fontSize: 11, color: C.muted, fontWeight: 700 }}>{label}</div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 800,
          marginTop: 3,
          color: alert ? C.accentDark : C.ink,
        }}
      >
        {value}
        {unit && <span style={{ fontSize: 13, fontWeight: 700 }}> {unit}</span>}
      </div>
    </div>
  );
}

function Stage({
  label,
  done,
  active,
  index,
  connectorFilled,
  showConnector,
}: {
  label: string;
  done: boolean;
  active: boolean;
  index: number;
  connectorFilled: boolean;
  showConnector: boolean;
}) {
  const circle: React.CSSProperties = {
    width: 26,
    height: 26,
    margin: "0 auto",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    fontWeight: 800,
    color: done ? "#fff" : active ? "#fff" : C.muted3,
    background: done ? C.green : active ? C.accent : "#F1E8DD",
    boxShadow: active ? `0 0 0 4px ${C.accentSoft}` : "none",
  };
  const labelStyle: React.CSSProperties = {
    fontSize: 10,
    fontWeight: active ? 800 : 700,
    color: done ? C.green : active ? C.accentDark : C.muted3,
    marginTop: 6,
  };
  return (
    <>
      <div style={{ flex: 1, textAlign: "center" }}>
        <div style={circle}>{done ? "✓" : index + 1}</div>
        <div style={labelStyle}>{label}</div>
      </div>
      {showConnector && (
        <div
          style={{
            flex: "0 0 18px",
            height: 2,
            background: connectorFilled ? C.accent : C.border2,
            marginTop: 13,
          }}
        />
      )}
    </>
  );
}
