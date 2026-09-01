"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { UserPlus, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { t } = useI18n();

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError("Full Name must be at least 2 characters.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6-9.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long with uppercase, lowercase, numbers, and special characters.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phoneNumber, password }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push(`/auth/verify-otp?phone=${phoneNumber}&purpose=REGISTRATION&demoOtp=${data.demoOtp || ""}`);
      } else {
        setError(data.error || "Registration failed. Please try again.");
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
        <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
          <UserPlus className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">
          {t("auth.registerTitle", "Create a Citizen Account")}
        </h1>
        <p className="text-xs text-slate-400">
          Verify your phone to participate in the national census and voice community needs.
        </p>
      </div>

      <form
        onSubmit={handleRegister}
        className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            {t("auth.fullName", "Full Legal Name")} *
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Anup Bhogawade"
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          />
        </div>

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
            placeholder="Min 8 chars (e.g. Secure@2026)"
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          />
          <span className="text-[10px] text-slate-400 mt-1 block">
            Requires uppercase, lowercase, number, and special character.
          </span>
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
          className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 disabled:opacity-50 text-white font-bold rounded-full transition-all shadow-md shadow-emerald-950 text-xs sm:text-sm hover:scale-[1.02]"
        >
          <span>{isLoading ? "Creating..." : t("auth.registerBtn", "Create Account")}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="text-center pt-2 text-xs text-slate-400">
          <span>{t("auth.haveAccount", "Already registered?")} </span>
          <Link href="/auth/login" className="text-blue-400 hover:text-blue-300 font-semibold">
            {t("auth.loginBtn", "Sign In")}
          </Link>
        </div>
      </form>
    </div>
  );
}
