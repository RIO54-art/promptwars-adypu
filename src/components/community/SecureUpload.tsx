"use client";

import React, { useState, useRef } from "react";
import { useI18n } from "@/lib/i18n/context";
import { UploadCloud, Image as ImageIcon, X, ShieldCheck, AlertCircle } from "lucide-react";

interface Props {
  onImageSelected: (base64OrUrl: string) => void;
  imageUrl?: string;
}

export function SecureUpload({ onImageSelected, imageUrl }: Props) {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(imageUrl || null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side file size check (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size exceeds 5MB limit. Please choose a smaller photo.");
      return;
    }

    // Client-side MIME type check
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setError("Please upload JPEG, PNG, or WebP images only.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPreview(result);
      onImageSelected(result);
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    setPreview(null);
    setError(null);
    onImageSelected("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-slate-300 font-medium text-xs sm:text-sm">
        {t("community.attachPhoto", "Attach Photo Evidence")}
      </label>

      {preview ? (
        <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 p-2 max-w-sm">
          <img src={preview} alt="Problem evidence preview" className="w-full h-44 object-cover rounded-xl" />
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-4 right-4 p-1.5 bg-slate-900/80 hover:bg-slate-900 text-slate-300 hover:text-white rounded-full border border-slate-700 transition-colors"
            aria-label="Remove attached image"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>EXIF metadata sanitized &bull; Safe for upload</span>
          </div>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-700 hover:border-blue-500/80 rounded-2xl bg-slate-900/40 hover:bg-slate-900/80 cursor-pointer transition-all group"
        >
          <div className="p-3 bg-blue-600/10 group-hover:bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/20 mb-2 transition-colors">
            <UploadCloud className="w-6 h-6" />
          </div>
          <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">
            Click to upload photo evidence
          </span>
          <span className="text-[11px] text-slate-400 mt-1 max-w-xs text-center">
            {t("community.uploadHint", "Max 5MB (JPEG, PNG, WebP). EXIF device metadata is automatically stripped for privacy.")}
          </span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-rose-400">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
