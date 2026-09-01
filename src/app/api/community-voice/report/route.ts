import { NextRequest, NextResponse } from "next/server";
import { CommunityReportSchema } from "@/lib/validation/reportSchema";
import { queries } from "@/lib/db/queries";
import { classifyCommunityReport } from "@/lib/ai/clustering";
import { verifySessionToken } from "@/lib/auth/session";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const token = req.cookies.get("session_token")?.value;
    const session = token ? await verifySessionToken(token) : null;
    const userId = session?.userId;

    const body = await req.json();
    const parsed = CommunityReportSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed", details: parsed.error.format() }, { status: 400 });
    }

    const { category, title, description, state, district, locality, latitude, longitude, imageUrl } = parsed.data;

    // AI Classification & Duplicate Clustering
    const aiResult = classifyCommunityReport({
      title,
      description,
      district,
      locality,
      declaredCategory: category,
    });

    const report = queries.createCommunityReport({
      userId,
      category: aiResult.predictedCategory,
      title,
      description,
      state,
      district,
      locality,
      latitude,
      longitude,
      imageUrl,
      aiClusterId: aiResult.matchedClusterId,
      aiSeverityScore: aiResult.severityScore,
    });

    queries.logAuditEvent("COMMUNITY_REPORT_CREATED", userId, ip, {
      reportId: report.id,
      category: report.category,
      clusterId: aiResult.matchedClusterId,
    });

    return NextResponse.json({
      success: true,
      message: "Community report submitted successfully.",
      report,
      aiResult,
    });
  } catch (error) {
    console.error("Report submit error:", error);
    return NextResponse.json({ error: "Failed to submit community report" }, { status: 500 });
  }
}
