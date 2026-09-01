"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import {
  CheckCircle2,
  ShieldCheck,
  Download,
  Home,
  Megaphone,
  QrCode,
  Lock,
  Calendar,
} from "lucide-react";

function ReceiptContent() {
  const searchParams = useSearchParams();
  const { t } = useI18n();
  const code = searchParams.get("code") || "CS-2026-A97K2";
  const dummyHash = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-8 py-6 max-w-2xl mx-auto">
      {/* Top Banner */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40 shadow-xl shadow-emerald-950">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {t("census.receipt.title", "Census Participation Receipt")}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          {t("census.receipt.subtitle", "Thank you for fulfilling your civic duty! Your household submission has been securely recorded.")}
        </p>
      </div>

      {/* Official Receipt Certificate Card */}
      <div className="p-6 sm:p-8 bg-slate-900 border-2 border-slate-700/80 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-bl-full pointer-events-none" />

        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-white tracking-tight">CensusSaathi Digital Acknowledgment</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>

        {/* Reference Code Box */}
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-1 text-center">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
            {t("census.receipt.refCodeLabel", "Anonymized Submission Reference Code")}
          </span>
          <span className="text-2xl sm:text-3xl font-black text-blue-400 tracking-widest font-mono select-all">
            {code}
          </span>
        </div>

        {/* Cryptographic Hash */}
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 font-semibold">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t("census.receipt.hashLabel", "Cryptographic Integrity Hash (SHA-256)")}</span>
          </div>
          <div className="p-2.5 bg-slate-950 rounded-xl font-mono text-[11px] text-slate-300 break-all select-all border border-slate-800">
            {dummyHash}
          </div>
        </div>

        {/* Security & Verification Notice */}
        <div className="flex items-start gap-2.5 p-3.5 bg-emerald-950/30 border border-emerald-500/20 rounded-xl text-xs text-emerald-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
          <span>
            This receipt serves as statistical confirmation of household participation. No commercial entity or unauthorized party has access to your raw personal responses.
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-all shadow-md shadow-blue-900/30 text-xs sm:text-sm"
          >
            <Download className="w-4 h-4" />
            <span>{t("census.receipt.downloadBtn", "Print / Save Receipt")}</span>
          </button>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-5 py-3 font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-full transition-all text-xs sm:text-sm"
          >
            <Home className="w-4 h-4" />
            <span>{t("census.receipt.returnHome", "Back to Home")}</span>
          </Link>
        </div>
      </div>

      {/* Community Voice Bridge Banner */}
      <div className="p-6 bg-gradient-to-r from-teal-950/60 to-slate-900 border border-teal-500/30 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="space-y-1">
          <h3 className="font-bold text-white text-base">
            {t("census.receipt.voiceCTA", "Would you like to report a local civic issue in your ward?")}
          </h3>
          <p className="text-xs text-slate-300">
            Potholes, water supply, sanitation, streetlights — make your neighborhood voice heard.
          </p>
        </div>
        <Link
          href="/community-voice"
          className="flex items-center gap-2 px-5 py-2.5 font-bold text-slate-900 bg-teal-400 hover:bg-teal-300 rounded-full transition-all shadow-md text-xs sm:text-sm whitespace-nowrap"
        >
          <Megaphone className="w-4 h-4" />
          <span>Report an Issue</span>
        </Link>
      </div>
    </div>
  );
}

export default function ReceiptPage() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-slate-400">Loading receipt...</div>}>
      <ReceiptContent />
    </Suspense>
  );
}
