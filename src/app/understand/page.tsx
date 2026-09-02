"use client";

import React from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { SpeechButton } from "@/components/common/SpeechButton";
import {
  BookOpen,
  PieChart,
  Vote,
  ShieldCheck,
  Building2,
  ArrowRight,
  HelpCircle,
  Lock,
  FileCheck2,
} from "lucide-react";

export default function UnderstandPage() {
  const { t } = useI18n();

  const speechHeaderText = `${t("understand.title", "Why the Census Matters to You")}. ${t(
    "understand.subtitle",
    "Census data directly shapes schools, hospitals, roads, water supply, and public services in your neighborhood."
  )}`;

  const pillars = [
    {
      icon: PieChart,
      title: t("understand.pillars.planning.title", "Fair Resource Allocation"),
      desc: t(
        "understand.pillars.planning.desc",
        "Ensures government welfare funds, healthcare centers, and educational institutions are distributed where real families live."
      ),
      color: "text-blue-400 bg-blue-600/20 border-blue-500/30",
    },
    {
      icon: Vote,
      title: t("understand.pillars.representation.title", "Democratic Representation"),
      desc: t(
        "understand.pillars.representation.desc",
        "Determines parliamentary and legislative constituency boundaries so your community receives fair democratic voice."
      ),
      color: "text-amber-400 bg-amber-600/20 border-amber-500/30",
    },
    {
      icon: ShieldCheck,
      title: t("understand.pillars.privacy.title", "Strict Data Privacy"),
      desc: t(
        "understand.pillars.privacy.desc",
        "Census records are protected by statistical secrecy. Personal data is never shared for commercial advertising or law enforcement."
      ),
      color: "text-emerald-400 bg-emerald-600/20 border-emerald-500/30",
    },
    {
      icon: Building2,
      title: t("understand.pillars.community.title", "Community Empowerment"),
      desc: t(
        "understand.pillars.community.desc",
        "Connects demographic data with local civic issues to give community leaders actionable insights into neighborhood needs."
      ),
      color: "text-violet-400 bg-violet-600/20 border-violet-500/30",
    },
  ];

  const faqs = [
    {
      q: "Is my personal census information shared publicly?",
      a: "No. Individual household records are strictly confidential and protected by national statistical secrecy laws. Only aggregated numerical totals (e.g. total population per ward) are published.",
    },
    {
      q: "Does CensusSaathi collect Aadhaar card numbers?",
      a: "No. In accordance with data minimization and statutory boundaries, CensusSaathi does NOT collect, store, or process Aadhaar numbers, biometric scans, or identity card photos.",
    },
    {
      q: "Can I fill the census form without internet?",
      a: "Yes! CensusSaathi is built offline-first. All your inputs are stored locally in your browser's IndexedDB and will synchronize safely once internet connectivity is restored.",
    },
    {
      q: "What is the difference between Identity Verification and Household Verification?",
      a: "Identity verification verifies your account credentials. Household verification records your dwelling and self-declared household members. The system never assumes identity verification proves household membership.",
    },
  ];

  return (
    <div className="space-y-12 py-6 max-w-4xl mx-auto">
      {/* Header */}
      <section className="text-center space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-semibold rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Civic Education & Transparency</span>
          </div>
          <SpeechButton text={speechHeaderText} size="sm" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          {t("understand.title", "Why the Census Matters to You")}
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t(
            "understand.subtitle",
            "Census data directly shapes schools, hospitals, roads, water supply, and public services in your neighborhood."
          )}
        </p>
      </section>

      {/* 4 Pillars Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <div
              key={i}
              className="p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl w-fit border ${p.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <SpeechButton text={`${p.title}. ${p.desc}`} size="sm" />
              </div>
              <h2 className="text-lg font-bold text-white tracking-tight">{p.title}</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Privacy Pledge Card */}
      <section className="p-6 sm:p-8 bg-slate-900/90 border border-emerald-500/30 rounded-3xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Our Civic Privacy Pledge</h2>
            <p className="text-xs text-slate-400">Security, Transparency & Data Minimization</p>
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-200 pt-2">
          <li className="flex items-start gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>Zero commercial ad tracking or third-party data selling.</span>
          </li>
          <li className="flex items-start gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>SHA-256 cryptographic submission integrity verification.</span>
          </li>
          <li className="flex items-start gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>EXIF camera metadata stripped from all community uploads.</span>
          </li>
          <li className="flex items-start gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>Community Pulse aggregated metrics never display citizen names.</span>
          </li>
        </ul>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-blue-400" />
          <span>Frequently Asked Questions</span>
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="p-5 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-2">
              <h3 className="font-semibold text-white text-sm sm:text-base">{faq.q}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="text-center pt-4">
        <Link
          href="/census"
          className="inline-flex items-center gap-2 px-8 py-3.5 font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-full shadow-xl shadow-blue-900/30 transition-all hover:scale-105"
        >
          <span>Begin Your Guided Census Questionnaire</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
