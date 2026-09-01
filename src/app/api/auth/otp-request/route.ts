import { NextRequest, NextResponse } from "next/server";
import { OtpRequestSchema } from "@/lib/validation/authSchema";
import { issueOtp } from "@/lib/auth/otp";
import { checkRateLimit } from "@/lib/security/rateLimiter";
import { queries } from "@/lib/db/queries";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const body = await req.json();
    const parsed = OtpRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const { phoneNumber, purpose } = parsed.data;

    // Rate limiting: max 3 requests per 10 minutes per phone
    const limit = checkRateLimit(`otp_req_${phoneNumber}`, { maxRequests: 3, windowMs: 10 * 60 * 1000 });
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many OTP requests for this mobile number. Please wait before requesting another code." },
        { status: 429 }
      );
    }

    const otp = issueOtp(phoneNumber, purpose);
    queries.logAuditEvent("OTP_REQUESTED", undefined, ip, { phone: phoneNumber, purpose });

    return NextResponse.json({
      success: true,
      message: "Verification code sent to your mobile number.",
      expiresAt: otp.expiresAt,
      demoOtp: otp.code,
    });
  } catch (error) {
    console.error("OTP request error:", error);
    return NextResponse.json({ error: "Failed to dispatch verification code." }, { status: 500 });
  }
}
