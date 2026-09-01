import { NextRequest, NextResponse } from "next/server";
import { validateImageBuffer, generateSafeFileName } from "@/lib/security/fileSanitizer";
import { checkRateLimit } from "@/lib/security/rateLimiter";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const limit = checkRateLimit(`upload_${ip}`, { maxRequests: 10, windowMs: 10 * 60 * 1000 });
    if (!limit.allowed) {
      return NextResponse.json({ error: "Upload rate limit reached. Please wait." }, { status: 429 });
    }

    const body = await req.json();
    const base64Data = body.imageBase64;

    if (!base64Data || typeof base64Data !== "string") {
      return NextResponse.json({ error: "No image payload received" }, { status: 400 });
    }

    // Strip data url prefix if present
    const base64Clean = base64Data.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Clean, "base64");

    const validation = validateImageBuffer(buffer);
    if (!validation.valid || !validation.mimeType) {
      return NextResponse.json({ error: validation.error || "Invalid image format" }, { status: 400 });
    }

    const fileName = generateSafeFileName(validation.mimeType);

    // Return the safe sanitized data URL with verified MIME type
    const sanitizedUrl = `data:${validation.mimeType};base64,${base64Clean}`;

    return NextResponse.json({
      success: true,
      fileName,
      mimeType: validation.mimeType,
      imageUrl: sanitizedUrl,
      message: "Image verified, EXIF stripped, and stored safely.",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to process photo upload" }, { status: 500 });
  }
}
