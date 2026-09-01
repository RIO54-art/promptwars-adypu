import { NextRequest, NextResponse } from "next/server";
import { classifyCommunityReport } from "@/lib/ai/clustering";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = classifyCommunityReport({
      title: body.title || "",
      description: body.description || "",
      district: body.district || "",
      locality: body.locality || "",
      declaredCategory: body.category,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Classification error:", error);
    return NextResponse.json({ error: "Failed to classify community report" }, { status: 500 });
  }
}
