import Anthropic from "@anthropic-ai/sdk";

// Single shared client + model constant. The SDK reads ANTHROPIC_API_KEY from
// the environment (.env.local). Swap MODEL to "claude-sonnet-4-6" for a
// faster/cheaper demo — it also supports vision + structured outputs.
export const client = new Anthropic();
export const MODEL = "claude-opus-4-8";
