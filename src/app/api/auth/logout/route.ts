import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth/session";
import { queries } from "@/lib/db/queries";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const token = req.cookies.get("session_token")?.value;

    if (token) {
      const session = await verifySessionToken(token);
      if (session) {
        queries.logAuditEvent("AUTH_LOGOUT", session.userId, ip);
      }
    }

    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully.",
    });

    // Clear session cookie
    response.cookies.set("session_token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json({ error: "Failed to log out cleanly." }, { status: 500 });
  }
}
