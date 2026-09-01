import { NextRequest, NextResponse } from "next/server";
import { OtpVerifySchema } from "@/lib/validation/authSchema";
import { verifyOtpCode } from "@/lib/auth/otp";
import { queries } from "@/lib/db/queries";
import { createSessionToken } from "@/lib/auth/session";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const body = await req.json();
    const parsed = OtpVerifySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid OTP format" }, { status: 400 });
    }

    const { phoneNumber, code, purpose } = parsed.data;
    const result = verifyOtpCode(phoneNumber, code, purpose);

    if (!result.success) {
      queries.logAuditEvent("OTP_VERIFICATION_FAILED", undefined, ip, { phone: phoneNumber, purpose });
      return NextResponse.json({ error: result.error || "Invalid OTP code" }, { status: 400 });
    }

    // OTP verified successfully
    const user = queries.getUserByPhone(phoneNumber);
    if (!user) {
      return NextResponse.json({ error: "User account not found" }, { status: 404 });
    }

    if (purpose === "REGISTRATION") {
      queries.markUserPhoneVerified(user.id);
    }

    // Issue session token
    const token = await createSessionToken({
      userId: user.id,
      phoneNumber: user.phoneNumber,
      fullName: user.fullName,
      role: user.role,
    });

    queries.logAuditEvent("AUTH_SESSION_ESTABLISHED", user.id, ip);

    const response = NextResponse.json({
      success: true,
      message: "Verification successful. Welcome to CensusSaathi!",
      user: {
        id: user.id,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber,
        role: user.role,
      },
    });

    // Set secure cookie
    response.cookies.set("session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 2 * 60 * 60, // 2 hours
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("OTP verification error:", error);
    return NextResponse.json({ error: "An unexpected error occurred during verification." }, { status: 500 });
  }
}
