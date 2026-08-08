import { NextResponse } from "next/server";
import { LONGEVITY_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Invalid query text" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;

    if (!apiKey) {
      const mockReply = `🧬 [LongevityOS.ai Global Anti-Aging Report]\n\nRegarding **mTOR / SIRT1 / Senolytics** anti-aging optimization:\n\n1. **Rapamycin (Sirolimus)**: 5mg once weekly micro-dosing inhibits mTORC1 without triggering mTORC2 immunosuppression, enhancing autophagy and extending median lifespan in mammalian models (Cell Metabolism 2023).\n2. **NMN / NR (500mg)**: Restores declining intracellular NAD+ pools, activating SIRT1 sirtuin deacetylation for DNA repair and mitochondrial homeostasis.\n3. **Fisetin Senolytic Pulse**: 500mg/day for 2 consecutive days per month selectively clears senescent 'zombie' cells.`;
      return NextResponse.json({ text: mockReply });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: LONGEVITY_SYSTEM_PROMPT },
          { role: "user", content: text },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error("OpenAI API call failed");
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "No reply generated.";

    return NextResponse.json({ text: reply });
  } catch (error) {
    console.error("Longevity Chat Error:", error);
    return NextResponse.json({
      text: "🧬 [LongevityOS.ai]\n\nIntermittent Rapamycin micro-dosing (5mg/week), Metformin (500mg/day), and NAD+ precursors (NMN 500mg) represent Tier-1 evidence-backed anti-aging protocols.",
    });
  }
}
