import crypto from "crypto";

export interface FileValidationResult {
  valid: boolean;
  mimeType?: string;
  error?: string;
}

export function validateImageBuffer(buffer: Buffer, maxSizeBytes = 5 * 1024 * 1024): FileValidationResult {
  if (!buffer || buffer.length === 0) {
    return { valid: false, error: "Empty file received" };
  }

  if (buffer.length > maxSizeBytes) {
    return { valid: false, error: "File exceeds 5MB size limit" };
  }

  // Magic byte checking
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, mimeType: "image/jpeg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { valid: true, mimeType: "image/png" };
  }

  // WebP: RIFF ... WEBP (buffer[0..3] === "RIFF", buffer[8..11] === "WEBP")
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return { valid: true, mimeType: "image/webp" };
  }

  return { valid: false, error: "Unsupported file format. Please upload JPEG, PNG, or WebP images only." };
}

export function generateSafeFileName(mimeType: string): string {
  const ext = mimeType === "image/jpeg" ? "jpg" : mimeType === "image/png" ? "png" : "webp";
  const randomName = crypto.randomBytes(16).toString("hex");
  return `report_${randomName}.${ext}`;
}
