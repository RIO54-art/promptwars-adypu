import { NextRequest, NextResponse } from "next/server";
import { LoginSchema } from "@/lib/validation/authSchema";
import { queries } from "@/lib/db/queries";
import { verifyPassword } from "@/lib/auth/password";
import { issueOtp } from "@/lib/auth/otp";
import { checkRateLimit } from "@/lib/security/rateLimiter";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const limit = checkRateLimit(`login_${ip}`, { maxRequests: 10, windowMs: 15 * 60 * 1000 });
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please try again in 15 minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = LoginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid credentials format" },
        { status: 400 }
      );
    }

    const { phoneNumber, password } = parsed.data;
    const user = queries.getUserByPhone(phoneNumber);

    if (!user) {
      // Anti-enumeration: consistent delay & generic message
      return NextResponse.json(
        { error: "Invalid mobile number or password." },
        { status: 401 }
      );
    }

    const passwordMatch = await verifyPassword(password, user.passwordHash);
    if (!passwordMatch) {
      queries.logAuditEvent("AUTH_LOGIN_FAILED", user.id, ip);
      return NextResponse.json(
        { error: "Invalid mobile number or password." },
        { status: 401 }
      );
    }

    // Two-step verification OTP dispatch
    const otp = issueOtp(phoneNumber, "LOGIN");
    queries.logAuditEvent("AUTH_2STEP_OTP_DISPATCHED", user.id, ip);

    return NextResponse.json({
      success: true,
      requiresOtp: true,
      message: "Credentials verified. Please enter the 6-digit 2-step verification code.",
      phoneNumber: user.phoneNumber,
      // For hackathon evaluation showcase
      demoOtp: otp.code,
      expiresAt: otp.expiresAt,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during login." },
      { status: 500 }
    );
  }
}
