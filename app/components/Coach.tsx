"use client";

import { useEffect, useRef, useState } from "react";
import { C } from "@/lib/design";
import { SAMPLE_BEATS } from "@/lib/sample";

export function Coach({
  onBack,
  onHome,
}: {
  onBack: () => void;
  onHome: () => void;
}) {
  const beats = SAMPLE_BEATS;
  const [revealed, setRevealed] = useState(1);
  const [choices, setChoices] = useState<Record<number, number>>({});
  const feedRef = useRef<HTMLDivElement>(null);

  const advance = () => setRevealed((r) => r + 1);
  const choose = (idx: number, i: number) => {
    setChoices((c) => ({ ...c, [idx]: i }));
    setRevealed(idx + 1);
  };
  const restart = () => {
    setRevealed(1);
    setChoices({});
  };

  useEffect(() => {
    feedRef.current?.scrollTo({
      top: feedRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [revealed]);

  const pending = beats[revealed];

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
        <button onClick={onBack} style={iconBtn}>
          ←
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.3px" }}>
            法庭模拟练习
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.muted }}>
            Court Practice · 这是练习，不是真实庭审
          </div>
        </div>
        <button
          onClick={restart}
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: C.muted2,
            background: "transparent",
            border: `1px solid ${C.border3}`,
            borderRadius: 9,
            padding: "7px 11px",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          重来
        </button>
      </div>

      {/* feed */}
      <div
        ref={feedRef}
        className="dc-scroll"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "8px 16px 18px",
          background: C.coachBg,
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontSize: 11,
            color: C.muted,
            fontWeight: 600,
            margin: "4px 0 14px",
            lineHeight: 1.6,
          }}
        >
          🏛️ 你正在练习一次亚特兰大交通法庭的 hearing。
          <br />
          AI 扮演法庭人员，气泡里有中文实时提示。
        </div>

        {beats.slice(0, revealed).map((b, i) => {
          if (b.type === "official")
            return (
              <Official key={i} role={b.role} en={b.en} zh={b.zh} />
            );
          if (b.type === "hint") return <Hint key={i} zh={b.zh} />;
          if (b.type === "hint-big") return <HintBig key={i} zh={b.zh} />;
          // choice -> the user's chosen reply
          const opt = b.options[choices[i]];
          return <UserBubble key={i} label={opt ? opt.label : ""} />;
        })}
      </div>

      {/* control bar */}
      <div
        style={{
          flex: "0 0 auto",
          padding: "12px 16px calc(12px + env(safe-area-inset-bottom))",
          background: C.app,
          borderTop: `1px solid ${C.border}`,
        }}
      >
        {!pending ? (
          <Done onRestart={restart} onHome={onHome} />
        ) : pending.type === "choice" ? (
          <div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                color: C.muted2,
                margin: "0 4px 9px",
                textAlign: "center",
              }}
            >
              {pending.prompt}
            </div>
            {pending.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => choose(revealed, i)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: C.card,
                  border: `1.5px solid ${C.border4}`,
                  borderRadius: 13,
                  padding: "11px 13px",
                  marginBottom: 8,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    lineHeight: 1.45,
                    color: C.ink,
                  }}
                >
                  {opt.label}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: C.muted,
                    fontWeight: 600,
                    marginTop: 3,
                  }}
                >
                  {opt.note}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <button onClick={advance} style={continueBtn}>
            {pending.type === "hint" || pending.type === "hint-big"
              ? "看看怎么应对 →"
              : "继续 Continue →"}
          </button>
        )}
      </div>
    </>
  );
}

function Official({
  role,
  en,
  zh,
}: {
  role: string;
  en: string;
  zh: string;
}) {
  return (
    <div style={{ marginBottom: 14, animation: "fadeUp 0.3s ease" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          marginBottom: 5,
        }}
      >
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: 8,
            background: C.ink,
            color: "#fff",
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          🧑‍⚖️
        </div>
        <span style={{ fontSize: 11, fontWeight: 800, color: "#7A6F64" }}>
          {role}
        </span>
      </div>
      <div
        style={{
          background: C.card,
          border: `1px solid ${C.border4}`,
          borderRadius: "4px 16px 16px 16px",
          padding: "12px 14px",
          fontSize: 13.5,
          fontWeight: 700,
          lineHeight: 1.55,
          color: C.ink,
          boxShadow: "0 2px 8px rgba(80,55,30,0.06)",
        }}
      >
        {en}
      </div>
      <div
        style={{
          background: C.accentSoft,
          borderRadius: 12,
          padding: "9px 12px",
          fontSize: 12,
          lineHeight: 1.6,
          color: "#6E4A38",
          marginTop: 6,
          marginLeft: 14,
        }}
      >
        💡 {zh}
      </div>
    </div>
  );
}

function Hint({ zh }: { zh: string }) {
  return (
    <div
      style={{ textAlign: "center", marginBottom: 14, animation: "fadeUp 0.3s ease" }}
    >
      <span
        style={{
          display: "inline-block",
          background: C.greenSoft,
          color: C.greenInk,
          fontSize: 11.5,
          fontWeight: 700,
          lineHeight: 1.6,
          padding: "8px 14px",
          borderRadius: 14,
          maxWidth: "90%",
        }}
      >
        📌 {zh}
      </span>
    </div>
  );
}

function HintBig({ zh }: { zh: string }) {
  return (
    <div
      style={{
        background: C.hintBig,
        border: `1.5px dashed ${C.hintBigBorder}`,
        borderRadius: 16,
        padding: "14px 15px",
        marginBottom: 14,
        whiteSpace: "pre-line",
        fontSize: 12.5,
        lineHeight: 1.75,
        color: C.hintBigInk,
        animation: "fadeUp 0.3s ease",
      }}
    >
      {zh}
    </div>
  );
}

function UserBubble({ label }: { label: string }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        marginBottom: 14,
        animation: "fadeUp 0.3s ease",
      }}
    >
      <div
        style={{
          background: C.accent,
          color: "#fff",
          borderRadius: "16px 4px 16px 16px",
          padding: "11px 14px",
          fontSize: 13.5,
          fontWeight: 700,
          lineHeight: 1.5,
          maxWidth: "82%",
          boxShadow: "0 3px 10px rgba(224,115,78,0.28)",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function Done({
  onRestart,
  onHome,
}: {
  onRestart: () => void;
  onHome: () => void;
}) {
  return (
    <>
      <div style={{ textAlign: "center", padding: "4px 0 10px" }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: C.greenInk }}>
          🎉 练习完成！
        </div>
        <div
          style={{
            fontSize: 11.5,
            color: C.muted,
            marginTop: 4,
            lineHeight: 1.5,
          }}
        >
          你已经走完一次完整的 hearing 流程。
          <br />
          真实庭审请向法院或律师确认细节。
        </div>
      </div>
      <div style={{ display: "flex", gap: 9 }}>
        <button
          onClick={onRestart}
          style={{
            flex: 1,
            textAlign: "center",
            background: C.card,
            border: `1.5px solid ${C.border4}`,
            color: C.ink,
            fontSize: 13.5,
            fontWeight: 800,
            padding: 13,
            borderRadius: 13,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          再练一次
        </button>
        <button
          onClick={onHome}
          style={{
            flex: 1,
            textAlign: "center",
            background: C.accent,
            color: "#fff",
            fontSize: 13.5,
            fontWeight: 800,
            padding: 13,
            border: "none",
            borderRadius: 13,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          返回首页
        </button>
      </div>
    </>
  );
}

const iconBtn: React.CSSProperties = {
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
};

const continueBtn: React.CSSProperties = {
  display: "block",
  width: "100%",
  background: C.ink,
  color: "#fff",
  textAlign: "center",
  fontSize: 14.5,
  fontWeight: 800,
  padding: 14,
  border: "none",
  borderRadius: 14,
  cursor: "pointer",
  fontFamily: "inherit",
};
