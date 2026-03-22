import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    if (!input?.trim()) {
      return NextResponse.json({ error: "Input is required" }, { status: 400 });
    }

    const OpenAI = (await import("openai")).default;
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.DEEPSEEK_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert startup lawyer and VC specialist.\n\nInclude all standard sections: 1) Investment Terms 2) Liquidation Preference 3) Anti-Dilution 4) Voting Rights 5) Board Composition 6) Investor Rights 7) Protective Provisions 8) Founder Vesting & Leaver provisions 9) Drag-Along / Tag-Along 10) ESOP Pool 11) Key Conditions Precedent 12) Terms to negotiate harder vs accept.\n\nNote market standards for the round type. Include a Founder Tips section. DISCLAIMER: This is a draft — must be reviewed by qualified legal counsel." },
        { role: "user", content: `Generate a term sheet:\n\n${input}` },
      ],
      temperature: 0.6,
      max_tokens: 3000,
    });

    const result = response.choices[0]?.message?.content || "No result generated.";
    return NextResponse.json({ result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
