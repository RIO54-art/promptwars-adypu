"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { Lock, Phone, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useI18n();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6-9.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber, password }),
      });

      const data = await res.json();
      if (res.ok && data.requiresOtp) {
        // Navigate to 2-step OTP verification
        router.push(`/auth/verify-otp?phone=${phoneNumber}&purpose=LOGIN&demoOtp=${data.demoOtp || ""}`);
      } else {
        setError(data.error || "Invalid mobile number or password.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-10 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">
          {t("auth.loginTitle", "Sign In to CensusSaathi")}
        </h1>
        <p className="text-xs text-slate-400">
          Secure, 2-step citizen authentication.
        </p>
      </div>

      <form
        onSubmit={handleLogin}
        className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            {t("auth.phone", "Mobile Number")} *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 text-xs">
              +91
            </div>
            <input
              type="tel"
              maxLength={10}
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
              placeholder="9876543210"
              className="w-full pl-12 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm font-medium tracking-wide"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            {t("auth.password", "Password")} *
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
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
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold rounded-full transition-all shadow-md shadow-blue-900/30 text-xs sm:text-sm hover:scale-[1.02]"
        >
          <span>{isLoading ? "Verifying..." : t("auth.loginBtn", "Sign In")}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="text-center pt-2 text-xs text-slate-400">
          <span>{t("auth.noAccount", "Don't have an account?")} </span>
          <Link href="/auth/register" className="text-blue-400 hover:text-blue-300 font-semibold">
            {t("auth.registerBtn", "Create Account")}
          </Link>
        </div>
      </form>

      <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl flex items-center gap-2 text-[11px] text-slate-400 justify-center">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
        <span>Protected by Argon2 security & single-use OTP verification.</span>
      </div>
    </div>
  );
}
