import { SignJWT, jwtVerify } from "jose";
import { SessionData } from "@/types/user";

const JWT_SECRET = process.env.JWT_SECRET || "censussaathi_default_secure_secret_key_2026_super_long";
const key = new TextEncoder().encode(JWT_SECRET);

export async function createSessionToken(payload: SessionData): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(key);
}

export async function verifySessionToken(token: string): Promise<SessionData | null> {
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    return payload as unknown as SessionData;
  } catch {
    return null;
  }
}
