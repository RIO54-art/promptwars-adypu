import crypto from "crypto";
import { queries } from "@/lib/db/queries";

export function generateSecureOtp(): string {
  return crypto.randomInt(100000, 999999).toString();
}

export function issueOtp(phoneNumber: string, purpose: string): { code: string; expiresAt: number } {
  const code = generateSecureOtp();
  const stored = queries.createOtp(phoneNumber, code, purpose);
  
  // In a production statutory gateway, this would dispatch via SMS gateway.
  // For the hackathon sandbox, the generated OTP is securely processed and also returned for demonstration verification.
  return {
    code,
    expiresAt: stored.expiresAt,
  };
}

export function verifyOtpCode(phoneNumber: string, code: string, purpose: string): { success: boolean; error?: string } {
  return queries.verifyOtp(phoneNumber, code, purpose);
}
