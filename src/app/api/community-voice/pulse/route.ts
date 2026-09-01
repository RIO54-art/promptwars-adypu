import { NextRequest, NextResponse } from "next/server";
import { queries } from "@/lib/db/queries";

export async function GET(req: NextRequest) {
  try {
    const metrics = queries.getPulseMetrics();
    return NextResponse.json({
      success: true,
      metrics,
    });
  } catch (error) {
    console.error("Pulse metrics error:", error);
    return NextResponse.json({ error: "Failed to fetch pulse metrics" }, { status: 500 });
  }
}
