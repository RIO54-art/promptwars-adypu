"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { useAuth } from "@/lib/auth/AuthContext";
import { ShieldCheck, ArrowRight, RefreshCw, KeyRound, AlertCircle } from "lucide-react";

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useI18n();
  const { checkAuth } = useAuth();

  const phone = searchParams.get("phone") || "9876543210";
  const purpose = searchParams.get("purpose") || "LOGIN";
  const initialDemoOtp = searchParams.get("demoOtp") || "";

  const [code, setCode] = useState(initialDemoOtp);
  const [demoOtp, setDemoOtp] = useState(initialDemoOtp);
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(60);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setInterval(() => setCooldown((c) => c - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [cooldown]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (code.length !== 6) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/otp-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: phone,
          code,
          purpose,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        // Successful verification -> update auth state & go to Census
        await checkAuth();
        router.push("/census");
      } else {
        setError(data.error || "Verification failed. Please check the code.");
      }
    } catch (err) {
      setError("Network error during verification.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0) return;
    setError(null);

    try {
      const res = await fetch("/api/auth/otp-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: phone,
          purpose,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setCooldown(60);
        if (data.demoOtp) {
          setDemoOtp(data.demoOtp);
          setCode(data.demoOtp);
        }
      } else {
        setError(data.error || "Failed to resend OTP.");
      }
    } catch {
      setError("Network error while requesting new OTP.");
    }
  };

  return (
    <div className="max-w-md mx-auto py-10 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">
          {t("auth.otpTitle", "Two-Step OTP Verification")}
        </h1>
        <p className="text-xs text-slate-300">
          Enter the 6-digit code for <span className="font-semibold text-white">+91 {phone}</span>
        </p>
      </div>

      {demoOtp && (
        <div className="p-3 bg-blue-950/70 border border-blue-500/40 rounded-2xl text-xs text-blue-200 text-center">
          <span className="font-semibold">Demo Sandbox OTP:</span>{" "}
          <span className="font-mono font-bold text-sm tracking-widest text-white">{demoOtp}</span>
        </div>
      )}

      <form
        onSubmit={handleVerify}
        className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1 text-center">
            {t("auth.otpPlaceholder", "6-Digit Code")}
          </label>
          <input
            type="text"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            placeholder="000000"
            className="w-full text-center tracking-widest font-mono text-2xl py-3 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-rose-950/40 border border-rose-500/30 text-rose-400 rounded-xl text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || code.length !== 6}
          className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 disabled:opacity-50 text-white font-bold rounded-full transition-all shadow-md shadow-blue-900/30 text-xs sm:text-sm hover:scale-[1.02]"
        >
          <span>{isLoading ? "Verifying..." : t("auth.verifyBtn", "Verify & Continue")}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
          <span>
            {cooldown > 0 ? (
              <span>
                {t("auth.resendCooldown", "Resend code in")} {cooldown} {t("auth.seconds", "s")}
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{t("auth.resendOtp", "Resend OTP")}</span>
              </button>
            )}
          </span>
          <span className="text-[11px] text-slate-500">Expires in 5m</span>
        </div>
      </form>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-slate-400">Loading verification...</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}
