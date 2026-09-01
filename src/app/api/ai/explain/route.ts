import { NextRequest, NextResponse } from "next/server";
import { explainTerminology } from "@/lib/ai/explainer";
import { SupportedLanguage } from "@/types/i18n";
import { checkRateLimit } from "@/lib/security/rateLimiter";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const limit = checkRateLimit(`ai_${ip}`, { maxRequests: 30, windowMs: 60 * 1000 });
    if (!limit.allowed) {
      return NextResponse.json({ error: "AI rate limit reached. Please wait a moment." }, { status: 429 });
    }

    const body = await req.json();
    const query = body.query || "";
    const language: SupportedLanguage = body.language || "en";

    const result = explainTerminology(query, language);
    return NextResponse.json(result);
  } catch (error) {
    console.error("AI explain error:", error);
    return NextResponse.json({ error: "Failed to generate explanation" }, { status: 500 });
  }
}
