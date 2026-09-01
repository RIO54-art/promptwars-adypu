"use client";

import React from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import {
  FileSpreadsheet,
  Megaphone,
  BarChart3,
  BookOpen,
  Sparkles,
  WifiOff,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Globe2,
  Users,
  Compass,
} from "lucide-react";

export default function HomePage() {
  const { t, openLanguageModal } = useI18n();

  const featureCards = [
    {
      title: "Multilingual By Design",
      desc: "Instant language switching across English, Hindi, and Marathi with zero machine-translated placeholders.",
      icon: Globe2,
      color: "from-blue-600/20 to-blue-500/5 text-blue-400 border-blue-500/30",
    },
    {
      title: "AI Census Terminology Guide",
      desc: "Get plain-language explanations of complex census questions without altering your official answers.",
      icon: Sparkles,
      color: "from-violet-600/20 to-violet-500/5 text-violet-400 border-violet-500/30",
    },
    {
      title: "Offline-First AutoSave",
      desc: "Continue filling forms seamlessly even with no mobile signal. IndexedDB auto-saves every keystroke.",
      icon: WifiOff,
      color: "from-amber-600/20 to-amber-500/5 text-amber-400 border-amber-500/30",
    },
    {
      title: "Accuracy Assistant",
      desc: "Detects subtle demographic contradictions respectfully, ensuring census data reliability before submission.",
      icon: CheckCircle2,
      color: "from-emerald-600/20 to-emerald-500/5 text-emerald-400 border-emerald-500/30",
    },
    {
      title: "Community Voice & Pulse",
      desc: "Report neighborhood infrastructure issues. AI categorizes and aggregates duplicate complaints into civic insights.",
      icon: Megaphone,
      color: "from-teal-600/20 to-teal-500/5 text-teal-400 border-teal-500/30",
    },
    {
      title: "2-Step Secure Trust Layer",
      desc: "Single-use OTPs, Argon2 password hashing, rate limiting, and zero fake Aadhaar credentials.",
      icon: ShieldCheck,
      color: "from-rose-600/20 to-rose-500/5 text-rose-400 border-rose-500/30",
    },
  ];

  return (
    <div className="space-y-16 py-6">
      {/* Hero Section */}
      <section className="relative text-center space-y-6 max-w-3xl mx-auto pt-6">
        {/* Glow backdrop aura */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Civic Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-semibold text-slate-300 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{t("hero.badge", "Official Civic Innovation Prototype")}</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
          {t("hero.title", "Your Voice Shapes the Nation's Future")}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t("hero.description", "CensusSaathi makes national census participation simple, private, and accessible. Understand complex questions with AI assistance, complete forms even offline, and voice local neighborhood issues.")}
        </p>

        {/* Hero CTA Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
          <Link
            href="/census"
            className="flex items-center justify-center gap-2.5 px-6 py-3.5 w-full sm:w-auto text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 rounded-full shadow-lg shadow-blue-900/40 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{t("hero.startCensus", "Start Guided Census")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/community-voice"
            className="flex items-center justify-center gap-2.5 px-6 py-3.5 w-full sm:w-auto text-sm font-bold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-full transition-all hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
          >
            <Megaphone className="w-4 h-4 text-teal-400" />
            <span>{t("hero.reportIssue", "Report Community Issue")}</span>
          </Link>
        </div>

        {/* Quick link to Understand */}
        <div className="pt-2">
          <Link
            href="/understand"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t("hero.understandLink", "Why Does the Census Matter?")} &rarr;</span>
          </Link>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Built for Real Civic Impact & Resilience
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A comprehensive, multilingual demographic companion designed for every citizen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featureCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className={`p-6 rounded-2xl bg-gradient-to-b ${card.color} border backdrop-blur-sm shadow-xl space-y-3 transition-transform hover:-translate-y-1`}
              >
                <div className="p-3 bg-slate-900/90 rounded-xl w-fit border border-slate-800">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">{card.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Judge & Evaluator Guided Sandbox Tour Banner */}
      <section className="p-8 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-teal-950/60 border border-blue-500/30 shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
              <Compass className="w-4 h-4 text-blue-400 animate-spin" style={{ animationDuration: "12s" }} />
              <span>Judge & Evaluator Showcase Tour</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Experience the 11 Hackathon Milestones
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              1. Language Selection &bull; 2. Understand Context &bull; 3. 2-Step Auth &bull; 4. Guided Form &bull; 5. AI Explainer &bull; 6. Consistency Checks &bull; 7. Offline AutoSave &bull; 8. Community Voice &bull; 9. AI Deduplication &bull; 10. Community Pulse &bull; 11. Cryptographic Receipt.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/census"
              className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-all shadow-md shadow-blue-900/30"
            >
              Start Census Tour
            </Link>
            <Link
              href="/community-voice/pulse"
              className="px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-full transition-all border border-slate-700"
            >
              View Community Pulse
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
