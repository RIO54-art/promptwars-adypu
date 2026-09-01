import { NextRequest, NextResponse } from "next/server";
import { RegisterSchema } from "@/lib/validation/authSchema";
import { queries } from "@/lib/db/queries";
import { hashPassword } from "@/lib/auth/password";
import { issueOtp } from "@/lib/auth/otp";
import { checkRateLimit } from "@/lib/security/rateLimiter";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const limit = checkRateLimit(`reg_${ip}`, { maxRequests: 5, windowMs: 15 * 60 * 1000 });
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many registration attempts. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = RegisterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { fullName, phoneNumber, password } = parsed.data;

    // Check existing user
    const existing = queries.getUserByPhone(phoneNumber);
    if (existing) {
      return NextResponse.json(
        { error: "An account with this mobile number already exists." },
        { status: 409 }
      );
    }

    // Hash password & create user
    const passwordHash = await hashPassword(password);
    const user = queries.createUser({
      fullName,
      phoneNumber,
      passwordHash,
    });

    // Issue initial OTP for phone verification
    const otp = issueOtp(phoneNumber, "REGISTRATION");
    queries.logAuditEvent("AUTH_REGISTER_INITIATED", user.id, ip, { phone: phoneNumber });

    return NextResponse.json({
      success: true,
      message: "Account created. Please verify your mobile number with the OTP.",
      userId: user.id,
      phoneNumber: user.phoneNumber,
      // For hackathon sandbox testing
      demoOtp: otp.code,
      expiresAt: otp.expiresAt,
    });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during registration. Please try again." },
      { status: 500 }
    );
  }
}
