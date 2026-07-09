"use client";

import { useState } from "react";
import { C, FONT } from "@/lib/design";
import { Home } from "./components/Home";
import { Analysis } from "./components/Analysis";
import { Coach } from "./components/Coach";
import { SAMPLE_ANALYSIS } from "@/lib/sample";
import type { AnalysisData, ExtractedRow } from "@/lib/types";

type Screen = "home" | "analysis" | "coach";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisData>(SAMPLE_ANALYSIS);

  async function handleAnalyze(payload: { rows: ExtractedRow[]; goal: string }) {
    setAnalyzing(true);
    // Keep the overlay up for at least a beat so it doesn't flash.
    const minDelay = new Promise((r) => setTimeout(r, 1200));
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      await minDelay;
      if (res.ok && data && data.summary) setAnalysis(data);
    } catch {
      await minDelay; // fall back to whatever analysis is in state (sample)
    } finally {
      setAnalyzing(false);
      setScreen("analysis");
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.page,
        fontFamily: FONT,
        color: C.ink,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 440,
          margin: "0 auto",
          height: "100vh",
          maxHeight: "100vh",
          overflow: "hidden",
          background: C.app,
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 0 70px rgba(70,45,20,0.14)",
          position: "relative",
        }}
      >
        {/* status bar */}
        <div
          style={{
            flex: "0 0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 22px 4px",
            fontSize: 13,
            fontWeight: 700,
            color: C.ink,
          }}
        >
          <span>9:41</span>
          <span
            style={{
              display: "flex",
              gap: 5,
              alignItems: "center",
              opacity: 0.75,
              fontSize: 11,
            }}
          >
            ●●● ▮▮▮ ▮
          </span>
        </div>

        {screen === "home" && <Home onAnalyze={handleAnalyze} />}
        {screen === "analysis" && (
          <Analysis
            data={analysis}
            onBack={() => setScreen("home")}
            onCoach={() => setScreen("coach")}
          />
        )}
        {screen === "coach" && (
          <Coach
            onBack={() => setScreen("analysis")}
            onHome={() => setScreen("home")}
          />
        )}

        {/* loading overlay */}
        {analyzing && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(251,246,240,0.96)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              zIndex: 50,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                border: `4px solid ${C.accentSoftBorder}`,
                borderTopColor: C.accent,
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: C.accentDark }}>
                正在用中文解读你的罚单…
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: C.muted,
                  marginTop: 5,
                  lineHeight: 1.6,
                }}
              >
                识别违章条款 · 整理处理路径 · 生成准备清单
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
