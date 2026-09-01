import { NextRequest, NextResponse } from "next/server";
import { queries } from "@/lib/db/queries";
import { verifySessionToken } from "@/lib/auth/session";

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get("session_token")?.value;
    const session = token ? await verifySessionToken(token) : null;
    const userId = session?.userId || "anon_draft_user";

    const body = await req.json();
    queries.saveCensusDraft(userId, body);

    return NextResponse.json({
      success: true,
      message: "Census draft saved successfully on server.",
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Draft save error:", error);
    return NextResponse.json({ error: "Failed to save draft" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("session_token")?.value;
    const session = token ? await verifySessionToken(token) : null;
    const userId = session?.userId || "anon_draft_user";

    const draft = queries.getCensusDraft(userId);
    return NextResponse.json({ draft });
  } catch (error) {
    return NextResponse.json({ draft: null });
  }
}
