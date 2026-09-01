import { NextRequest, NextResponse } from "next/server";
import { analyzeCensusConsistency } from "@/lib/ai/consistency";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const alerts = analyzeCensusConsistency(body);

    return NextResponse.json({
      success: true,
      hasInconsistencies: alerts.length > 0,
      alerts,
    });
  } catch (error) {
    console.error("Validation error:", error);
    return NextResponse.json({ error: "Failed to validate form consistency" }, { status: 500 });
  }
}
