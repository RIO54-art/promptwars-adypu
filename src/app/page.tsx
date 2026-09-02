"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { SpeechButton } from "@/components/common/SpeechButton";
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
  Compass,
  AlertTriangle,
  Lightbulb,
  CheckCircle,
  XCircle,
  TrendingUp,
} from "lucide-react";

export default function HomePage() {
  const { t } = useI18n();
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // One-time cinematic intro animation flag per session
    if (typeof window !== "undefined") {
      const animatedBefore = sessionStorage.getItem("censussaathi_hero_animated");
      if (!animatedBefore) {
        sessionStorage.setItem("censussaathi_hero_animated", "true");
      } else {
        setHasAnimated(true);
      }
    }
  }, []);

  const featureCards = [
    {
      title: t("features.multilingualTitle", "Multilingual By Design"),
      desc: t(
        "features.multilingualDesc",
        "Instant language switching across English, Hindi, and Marathi with zero machine-translated placeholders."
      ),
      icon: Globe2,
      color: "from-blue-600/20 to-blue-500/5 text-blue-400 border-blue-500/30",
    },
    {
      title: t("features.aiGuideTitle", "AI Census Terminology Guide"),
      desc: t(
        "features.aiGuideDesc",
        "Get plain-language explanations of complex census questions without altering your official answers."
      ),
      icon: Sparkles,
      color: "from-violet-600/20 to-violet-500/5 text-violet-400 border-violet-500/30",
    },
    {
      title: t("features.offlineTitle", "Offline-First AutoSave"),
      desc: t(
        "features.offlineDesc",
        "Continue filling forms seamlessly even with no mobile signal. IndexedDB auto-saves every keystroke."
      ),
      icon: WifiOff,
      color: "from-amber-600/20 to-amber-500/5 text-amber-400 border-amber-500/30",
    },
    {
      title: t("features.accuracyTitle", "Accuracy Assistant"),
      desc: t(
        "features.accuracyDesc",
        "Detects subtle demographic contradictions respectfully, ensuring census data reliability before submission."
      ),
      icon: CheckCircle2,
      color: "from-emerald-600/20 to-emerald-500/5 text-emerald-400 border-emerald-500/30",
    },
    {
      title: t("features.voiceTitle", "Community Voice & Pulse"),
      desc: t(
        "features.voiceDesc",
        "Report neighborhood infrastructure issues. AI categorizes and aggregates duplicate complaints into civic insights."
      ),
      icon: Megaphone,
      color: "from-teal-600/20 to-teal-500/5 text-teal-400 border-teal-500/30",
    },
    {
      title: t("features.securityTitle", "2-Step Secure Trust Layer"),
      desc: t(
        "features.securityDesc",
        "Single-use OTPs, Argon2 password hashing, rate limiting, and zero fake Aadhaar credentials."
      ),
      icon: ShieldCheck,
      color: "from-rose-600/20 to-rose-500/5 text-rose-400 border-rose-500/30",
    },
  ];

  const speechHeroText = `${t("hero.title", "Your Voice Shapes the Nation's Future")}. ${t(
    "hero.description",
    "CensusSaathi makes national census participation simple, private, and accessible. Understand complex questions with AI assistance, complete forms even offline, and voice local neighborhood issues."
  )}`;

  return (
    <div className="space-y-20 py-6">
      {/* Quick Section Anchor Pills Bar */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <a
          href="#hero"
          className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition-colors"
        >
          {t("app.name", "CensusSaathi")}
        </a>
        <a
          href="#problem"
          className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition-colors"
        >
          {t("sections.problem", "Problem")}
        </a>
        <a
          href="#solution"
          className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition-colors"
        >
          {t("sections.solution", "Solution")}
        </a>
        <a
          href="#pros"
          className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition-colors"
        >
          {t("sections.pros", "Advantages")}
        </a>
        <a
          href="#cons"
          className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition-colors"
        >
          {t("sections.cons", "Friction Solved")}
        </a>
        <a
          href="#impact"
          className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition-colors"
        >
          {t("sections.impact", "Civic Impact")}
        </a>
      </div>

      {/* Hero Section with Cinematic Intro */}
      <section
        id="hero"
        className={`relative text-center space-y-6 max-w-3xl mx-auto pt-4 transition-all duration-1000 ${
          hasAnimated ? "opacity-100 translate-y-0" : "animate-fadeIn"
        }`}
      >
        {/* Glow backdrop aura */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Top Civic Badge & Speech Listen Trigger */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-semibold text-slate-300 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{t("hero.badge", "Official Civic Innovation Prototype")}</span>
          </div>

          <SpeechButton text={speechHeroText} size="sm" />
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
          {t("hero.title", "Your Voice Shapes the Nation's Future")}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t(
            "hero.description",
            "CensusSaathi makes national census participation simple, private, and accessible. Understand complex questions with AI assistance, complete forms even offline, and voice local neighborhood issues."
          )}
        </p>

        {/* Hero CTA Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
          <Link
            href="/census"
            className="flex items-center justify-center gap-2.5 px-6 py-3.5 w-full sm:w-auto text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-500 hover:to-teal-400 rounded-full shadow-lg shadow-blue-900/40 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{t("hero.startCensus", "Start Guided Census")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/community-voice"
            className="flex items-center justify-center gap-2.5 px-6 py-3.5 w-full sm:w-auto text-sm font-bold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-full transition-all hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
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

      {/* PROBLEM SECTION */}
      <section id="problem" className="scroll-mt-24 p-8 rounded-3xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-xl shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                {t("sections.problem", "Problem")}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {t("sections.problemTitle", "The Civic Demographic Friction")}
              </h2>
            </div>
          </div>
          <SpeechButton
            text={`${t("sections.problemTitle", "The Civic Demographic Friction")}. ${t(
              "sections.problemDesc",
              "Traditional census operations suffer from language barriers, complex bureaucratic terminology, accidental demographic inconsistencies, and paper loss in low-network regions."
            )}`}
          />
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {t(
            "sections.problemDesc",
            "Traditional census operations suffer from language barriers, complex bureaucratic terminology, accidental demographic inconsistencies, and paper loss in low-network regions."
          )}
        </p>
      </section>

      {/* SOLUTION SECTION */}
      <section id="solution" className="scroll-mt-24 p-8 rounded-3xl bg-gradient-to-r from-blue-950/40 via-slate-900/90 to-teal-950/40 border border-teal-500/30 backdrop-blur-xl shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                {t("sections.solution", "Solution")}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {t("sections.solutionTitle", "The CensusSaathi Solution")}
              </h2>
            </div>
          </div>
          <SpeechButton
            text={`${t("sections.solutionTitle", "The CensusSaathi Solution")}. ${t(
              "sections.solutionDesc",
              "An accessible, offline-first, AI-assisted companion that guides citizens through demographic questions with dignity, privacy, and real-time community impact tracking."
            )}`}
          />
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {t(
            "sections.solutionDesc",
            "An accessible, offline-first, AI-assisted companion that guides citizens through demographic questions with dignity, privacy, and real-time community impact tracking."
          )}
        </p>
      </section>

      {/* PROS & CONS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* PROS */}
        <section id="pros" className="scroll-mt-24 p-6 rounded-3xl bg-emerald-950/30 border border-emerald-500/30 backdrop-blur-xl shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle className="w-5 h-5" />
              <h3 className="text-lg font-bold text-white">{t("sections.prosTitle", "Key Platform Advantages")}</h3>
            </div>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">&bull;</span>
              <span>{t("sections.pros1", "100% Offline Resilience — IndexedDB automatic form persistence")}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">&bull;</span>
              <span>{t("sections.pros2", "Zero Aadhaar biometric data required — Strict identity separation")}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">&bull;</span>
              <span>{t("sections.pros3", "Contextual AI explainability in plain regional languages")}</span>
            </li>
          </ul>
        </section>

        {/* CONS / FRICTION SOLVED */}
        <section id="cons" className="scroll-mt-24 p-6 rounded-3xl bg-blue-950/30 border border-blue-500/30 backdrop-blur-xl shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-blue-400">
              <XCircle className="w-5 h-5" />
              <h3 className="text-lg font-bold text-white">{t("sections.consTitle", "Challenges Mitigated")}</h3>
            </div>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-blue-400 font-bold">&bull;</span>
              <span>{t("sections.cons1", "Eliminates incomplete submissions due to connectivity drops")}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-400 font-bold">&bull;</span>
              <span>{t("sections.cons2", "Prevents member mismatch & age-education anomalies before submission")}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-400 font-bold">&bull;</span>
              <span>{t("sections.cons3", "Removes EXIF camera metadata to protect citizen privacy")}</span>
            </li>
          </ul>
        </section>
      </div>

      {/* IMPACT SECTION */}
      <section id="impact" className="scroll-mt-24 p-8 rounded-3xl bg-slate-900/90 border border-violet-500/30 backdrop-blur-xl shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-violet-400 uppercase tracking-wider">
                {t("sections.impact", "Civic Impact")}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {t("sections.impactTitle", "Real-World Civic Impact")}
              </h2>
            </div>
          </div>
          <SpeechButton
            text={`${t("sections.impactTitle", "Real-World Civic Impact")}. ${t(
              "sections.impactDesc",
              "Demographic accuracy ensures equitable distribution of government welfare, healthcare, schools, roads, and municipal infrastructure."
            )}`}
          />
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {t(
            "sections.impactDesc",
            "Demographic accuracy ensures equitable distribution of government welfare, healthcare, schools, roads, and municipal infrastructure."
          )}
        </p>
      </section>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {t("features.title", "Built for Real Civic Impact & Resilience")}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {t(
              "features.subtitle",
              "A comprehensive, multilingual demographic companion designed for every citizen."
            )}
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
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-slate-900/90 rounded-xl w-fit border border-slate-800">
                    <Icon className="w-6 h-6" />
                  </div>
                  <SpeechButton text={`${card.title}. ${card.desc}`} size="sm" />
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
