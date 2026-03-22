import { NextRequest, NextResponse } from "next/server";

function getClient() {
  const OpenAI = require("openai");
  return new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });
}

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    if (!input?.trim()) return NextResponse.json({ error: "Input is required" }, { status: 400 });
    const client = getClient();
    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are an expert startup lawyer and VC specialist. Generate a comprehensive, market-standard term sheet.\n\nInclude all standard sections: 1) Investment Terms 2) Liquidation Preference 3) Anti-Dilution 4) Voting Rights 5) Board Composition 6) Investor Rights 7) Protective Provisions 8) Founder Vesting & Leaver provisions 9) Drag-Along / Tag-Along 10) ESOP Pool 11) Key Conditions Precedent 12) Terms to negotiate harder vs accept.\n\nNote market standards for the round type. Include a "Founder Tips" section. DISCLAIMER: This is a draft — must be reviewed by qualified legal counsel.` },
        { role: "user", content: `Generate a term sheet:\n\n${input}` },
      ],
      temperature: 0.6, max_tokens: 3000,
    });
    return NextResponse.json({ result: response.choices[0]?.message?.content || "No result generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
