"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { SpeechButton } from "@/components/common/SpeechButton";
import { SupportedLanguage } from "@/types/i18n";
import {
  Lock,
  Phone,
  User,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Globe2,
  Sparkles,
  CheckCircle2,
  UserPlus,
  LogIn,
} from "lucide-react";

type AuthMode = "WELCOME" | "LOGIN" | "REGISTER";

export default function AuthMasterPage() {
  const router = useRouter();
  const { t, language, setLanguage } = useI18n();

  const [mode, setMode] = useState<AuthMode>("WELCOME");

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(true);

  // Status
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Password strength calculation
  const passwordStrength = useMemo(() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score; // 0 to 4
  }, [password]);

  const getStrengthLabel = () => {
    if (passwordStrength <= 1) return t("auth.passwordWeak", "Weak (Use 8+ chars with numbers & symbols)");
    if (passwordStrength <= 3) return t("auth.passwordFair", "Fair (Add uppercase or special characters)");
    return t("auth.passwordStrong", "Strong password");
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 1) return "bg-rose-500 text-rose-400";
    if (passwordStrength <= 3) return "bg-amber-500 text-amber-400";
    return "bg-emerald-500 text-emerald-400";
  };

  const speechWelcomeText = `${t("app.name", "CensusSaathi")}. ${t("auth.welcomeTitle", "Making Every Voice Count")}. ${t(
    "auth.welcomeDesc",
    "An accessible, secure, multilingual companion for national demographic participation and community empowerment."
  )}`;

  const handleLoginSubmit = async (e: React.FormEvent) => {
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
        router.push(`/auth/verify-otp?phone=${phoneNumber}&purpose=LOGIN&demoOtp=${data.demoOtp || ""}`);
      } else {
        setError(data.error || "Unable to sign in. Please check your credentials.");
      }
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError("Please enter your full legal name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6-9.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError(t("auth.passwordMismatch", "Passwords do not match."));
      return;
    }

    if (!acceptTerms) {
      setError("Please accept the terms and privacy pledge to continue.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phoneNumber,
          password,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push(`/auth/verify-otp?phone=${phoneNumber}&purpose=REGISTRATION&demoOtp=${data.demoOtp || ""}`);
      } else {
        setError(data.error || "Registration failed. Mobile number may already be registered.");
      }
    } catch {
      setError("Network error during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-6 space-y-6">
      {/* Top Welcome Brand Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-lg">
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 to-teal-400 flex items-center justify-center font-black text-[10px] text-white">
            CS
          </div>
          <span className="text-xs font-bold text-white tracking-wide">
            {t("app.name", "CensusSaathi")}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          {t("auth.welcomeTitle", "Making Every Voice Count")}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          {t("auth.welcomeDesc", "An accessible, secure, multilingual companion for national demographic participation and community empowerment.")}
        </p>

        {/* Audio Speech Trigger */}
        <div className="flex justify-center pt-1">
          <SpeechButton text={speechWelcomeText} size="sm" />
        </div>
      </div>

      {/* Language Quick Selector */}
      <div className="flex items-center justify-center gap-2 p-1.5 bg-slate-950/80 border border-slate-800 rounded-full max-w-xs mx-auto">
        <Globe2 className="w-4 h-4 text-blue-400 ml-2" />
        {(["en", "hi", "mr"] as SupportedLanguage[]).map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            className={`flex-1 py-1 text-xs font-bold rounded-full transition-all ${
              language === lang
                ? "bg-blue-600 text-white shadow-md shadow-blue-900/40"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {lang === "en" ? "English" : lang === "hi" ? "हिन्दी" : "मराठी"}
          </button>
        ))}
      </div>

      {/* Mode Navigation Tabs */}
      <div className="flex bg-slate-950/90 border border-slate-800 p-1.5 rounded-2xl">
        <button
          type="button"
          onClick={() => {
            setMode("WELCOME");
            setError(null);
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            mode === "WELCOME"
              ? "bg-slate-800 text-white border border-slate-700 shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {t("nav.home", "Overview")}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("LOGIN");
            setError(null);
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            mode === "LOGIN"
              ? "bg-blue-600 text-white shadow-md shadow-blue-900/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {t("auth.loginBtn", "Sign In")}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("REGISTER");
            setError(null);
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            mode === "REGISTER"
              ? "bg-teal-600 text-white shadow-md shadow-teal-900/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {t("auth.registerBtn", "Create Account")}
        </button>
      </div>

      {/* Main Glass Card Container */}
      <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 backdrop-blur-xl rounded-3xl shadow-2xl space-y-6">
        {/* VIEW 1: WELCOME SCREEN */}
        {mode === "WELCOME" && (
          <div className="space-y-6 text-center py-4 animate-fadeIn">
            <div className="p-4 bg-blue-950/40 border border-blue-500/30 rounded-2xl space-y-2">
              <div className="flex items-center justify-center gap-2 text-blue-400 font-bold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>{t("auth.welcomeSubtitle", "Empowering Every Citizen, Hearing Every Community")}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                CensusSaathi transforms national census participation through plain-language AI guidance, 100% offline form resilience, and civic community problem reporting.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <button
                type="button"
                onClick={() => setMode("REGISTER")}
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400 text-white font-bold text-sm rounded-full shadow-lg shadow-teal-900/30 transition-all hover:scale-[1.02]"
              >
                <UserPlus className="w-4 h-4" />
                <span>{t("auth.registerBtn", "Create Account")}</span>
              </button>

              <button
                type="button"
                onClick={() => setMode("LOGIN")}
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-full border border-slate-700 transition-all hover:scale-[1.02]"
              >
                <LogIn className="w-4 h-4 text-blue-400" />
                <span>{t("auth.loginBtn", "Sign In")}</span>
              </button>
            </div>
          </div>
        )}

        {/* VIEW 2: LOGIN FORM */}
        {mode === "LOGIN" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-400" />
                <span>{t("auth.loginTitle", "Sign In to CensusSaathi")}</span>
              </h2>
              <span className="text-[11px] text-slate-400">Step 1 of 2</span>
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
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-3.5 pr-10 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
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
              <button
                type="button"
                onClick={() => setMode("REGISTER")}
                className="text-teal-400 hover:text-teal-300 font-semibold"
              >
                {t("auth.registerBtn", "Create Account")}
              </button>
            </div>
          </form>
        )}

        {/* VIEW 3: REGISTER FORM */}
        {mode === "REGISTER" && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-teal-400" />
                <span>{t("auth.registerTitle", "Create a Citizen Account")}</span>
              </h2>
              <span className="text-[11px] text-slate-400">Step 1 of 2</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t("auth.fullName", "Full Legal Name")} *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rajesh Kumar"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 text-xs sm:text-sm"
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
                  className="w-full pl-12 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 text-xs sm:text-sm font-medium tracking-wide"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("auth.password", "Password")} *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-3.5 pr-10 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 text-xs sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("auth.confirmPassword", "Confirm Password")} *
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 text-xs sm:text-sm"
                />
              </div>
            </div>

            {/* Real-time Password Strength Meter */}
            {password && (
              <div className="space-y-1 pt-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">{t("auth.passwordStrength", "Password Strength")}:</span>
                  <span className={`font-semibold ${getStrengthColor().split(" ")[1]}`}>
                    {getStrengthLabel()}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${getStrengthColor().split(" ")[0]}`}
                    style={{ width: `${(passwordStrength / 4) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Terms Acceptance */}
            <label className="flex items-start gap-2 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5 rounded border-slate-700 bg-slate-950 text-teal-600 focus:ring-teal-500"
              />
              <span className="text-xs text-slate-300 leading-normal">
                {t("auth.acceptTerms", "I agree to the CensusSaathi Civic Privacy Pledge & Data Protection terms.")}
              </span>
            </label>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-rose-950/40 border border-rose-500/30 text-rose-400 rounded-xl text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400 disabled:opacity-50 text-white font-bold rounded-full transition-all shadow-md shadow-teal-900/30 text-xs sm:text-sm hover:scale-[1.02]"
            >
              <span>{isLoading ? "Creating Account..." : t("auth.registerBtn", "Create Account")}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2 text-xs text-slate-400">
              <span>{t("auth.haveAccount", "Already registered?")} </span>
              <button
                type="button"
                onClick={() => setMode("LOGIN")}
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                {t("auth.loginBtn", "Sign In")}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Security Footer Badge */}
      <div className="p-3.5 bg-slate-950/90 border border-slate-800 rounded-2xl flex items-center gap-2.5 text-xs text-slate-400 justify-center shadow-lg">
        <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
        <span>
          {t("auth.protectedNotice", "Protected by Argon2 encryption, 2-step OTP verification, and strict statistical secrecy.")}
        </span>
      </div>
    </div>
  );
}
