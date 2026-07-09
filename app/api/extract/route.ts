import { client, MODEL } from "@/lib/anthropic";
import { EXTRACT_SYSTEM, TICKET_FIELDS_SCHEMA } from "@/lib/prompts";
import { USE_MOCK, MOCK_TICKET, mockDelay } from "@/lib/mock";
import type { TicketFields } from "@/lib/types";

const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif"];

export async function POST(req: Request) {
  try {
    const { imageBase64, mediaType } = await req.json();

    if (USE_MOCK) {
      await mockDelay();
      return Response.json(MOCK_TICKET);
    }

    if (!imageBase64 || !ALLOWED.includes(mediaType)) {
      return Response.json(
        { error: "A PNG/JPEG/WebP/GIF image is required." },
        { status: 400 },
      );
    }

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: EXTRACT_SYSTEM,
      output_config: {
        format: { type: "json_schema", schema: TICKET_FIELDS_SCHEMA },
      },
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType,
                data: imageBase64,
              },
            },
            {
              type: "text",
              text: "Extract the citation fields from this image as JSON.",
            },
          ],
        },
      ],
    });

    const text = response.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") {
      return Response.json({ error: "No structured output." }, { status: 502 });
    }
    const fields = JSON.parse(text.text) as Partial<TicketFields>;
    return Response.json(fields);
  } catch (err) {
    console.error("extract error", err);
    return Response.json(
      { error: "Could not read the image. Please enter the details manually." },
      { status: 500 },
    );
  }
}
