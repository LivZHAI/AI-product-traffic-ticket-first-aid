import React from "react";
import { C } from "@/lib/design";

// Minimal inline formatter used across screens:
//   **bold**      -> bold (inherits color)
//   ~~red~~       -> bold, accent-dark (warnings)
//   `code`        -> mono chip
// Newlines become <br/>.
export function RichText({ text }: { text: string }) {
  const tokens = text.split(/(\*\*[^*]+\*\*|~~[^~]+~~|`[^`]+`|\n)/g);
  return (
    <>
      {tokens.map((tok, i) => {
        if (tok === "\n") return <br key={i} />;
        if (tok.startsWith("**") && tok.endsWith("**"))
          return (
            <b key={i} style={{ fontWeight: 800 }}>
              {tok.slice(2, -2)}
            </b>
          );
        if (tok.startsWith("~~") && tok.endsWith("~~"))
          return (
            <b key={i} style={{ fontWeight: 700, color: C.accentDark }}>
              {tok.slice(2, -2)}
            </b>
          );
        if (tok.startsWith("`") && tok.endsWith("`"))
          return (
            <span
              key={i}
              style={{
                fontFamily: "ui-monospace,monospace",
                fontSize: "12px",
                background: C.hairline,
                padding: "1px 5px",
                borderRadius: "5px",
              }}
            >
              {tok.slice(1, -1)}
            </span>
          );
        return <React.Fragment key={i}>{tok}</React.Fragment>;
      })}
    </>
  );
}
