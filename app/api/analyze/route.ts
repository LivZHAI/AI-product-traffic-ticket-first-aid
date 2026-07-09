import { client, MODEL } from "@/lib/anthropic";
import {
  ANALYSIS_SYSTEM,
  ANALYSIS_SCHEMA,
  analysisUserPrompt,
} from "@/lib/prompts";
import { USE_MOCK, mockDelay } from "@/lib/mock";
import { SAMPLE_ANALYSIS } from "@/lib/sample";
import type { AnalysisData, ExtractedRow } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const { rows = [], goal = "" } = (await req.json()) as {
      rows: ExtractedRow[];
      goal: string;
    };

    if (USE_MOCK) {
      await mockDelay(900);
      return Response.json(SAMPLE_ANALYSIS);
    }

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 3000,
      system: ANALYSIS_SYSTEM,
      output_config: {
        format: { type: "json_schema", schema: ANALYSIS_SCHEMA },
      },
      messages: [{ role: "user", content: analysisUserPrompt({ rows, goal }) }],
    });

    const text = response.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") {
      // Fall back to the scripted Atlanta content rather than failing the demo.
      return Response.json(SAMPLE_ANALYSIS);
    }
    return Response.json(JSON.parse(text.text) as AnalysisData);
  } catch (err) {
    console.error("analyze error", err);
    // Graceful fallback keeps the flow working even without API access.
    return Response.json(SAMPLE_ANALYSIS);
  }
}
