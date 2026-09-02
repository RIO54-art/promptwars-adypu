"use client";

import React, { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Sparkles, X, Send, BookOpen, Lightbulb, ShieldCheck } from "lucide-react";
import { explainTerminology, ExplainerResponse } from "@/lib/ai/explainer";
import { SpeechButton } from "@/components/common/SpeechButton";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export function AIGuideDrawer({ isOpen, onClose, initialQuery = "" }: Props) {
  const { t, language } = useI18n();
  const [query, setQuery] = useState(initialQuery);
  const [isLoading, setIsLoading] = useState(false);
  const [explanation, setExplanation] = useState<ExplainerResponse | null>(null);

  const quickTerms = [
    { key: "pucca", label: "Pucca House (पक्का मकान)" },
    { key: "kutcha", label: "Kutcha House (कच्चा मकान)" },
    { key: "head_of_household", label: "Head of Household (परिवार का मुखिया)" },
    { key: "primary_occupation", label: "Primary Occupation (मुख्य व्यवसाय)" },
  ];

  const handleAsk = (termToAsk?: string) => {
    const q = termToAsk || query;
    if (!q.trim()) return;

    setIsLoading(true);
    // Instant intelligent explanation lookup
    setTimeout(() => {
      const result = explainTerminology(q, language);
      setExplanation(result);
      setIsLoading(false);
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-drawer-title"
    >
      <div className="relative w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col p-6 text-slate-100 animate-slideInRight">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-violet-600/20 text-violet-400 rounded-xl border border-violet-500/30">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 id="ai-drawer-title" className="text-base font-bold text-white flex items-center gap-2">
                {t("ai.drawerTitle", "AI Census Guide")}
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-violet-500/20 text-violet-300 rounded-full border border-violet-500/30">
                  Read-Only
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                {t("ai.drawerSubtitle", "Ask questions or explore terminology in simple language.")}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close AI Guide Drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Terminology Chips */}
        <div className="py-4">
          <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            <span>Common Census Terms</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {quickTerms.map((term) => (
              <button
                key={term.key}
                onClick={() => {
                  setQuery(term.label);
                  handleAsk(term.key);
                }}
                className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700/80 transition-colors text-left"
              >
                {term.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input area */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAsk()}
            placeholder={t("ai.placeholder", "Ask about any census term or question...")}
            className="flex-1 px-3.5 py-2 text-xs sm:text-sm bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <button
            onClick={() => handleAsk()}
            disabled={isLoading || !query.trim()}
            className="px-3.5 py-2 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all shadow-md shadow-violet-900/30 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-violet-400"
            aria-label="Submit question to AI guide"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400">
              <Sparkles className="w-8 h-8 text-violet-400 animate-spin mb-3" />
              <p className="text-xs">{t("ai.loading", "Generating plain-language explanation...")}</p>
            </div>
          ) : explanation ? (
            <div className="p-4 bg-slate-950/70 border border-violet-500/30 rounded-2xl space-y-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-bold text-white">{explanation.term}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{explanation.simpleExplanation}</p>
              
              {explanation.culturalContext && (
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300">
                  <span className="font-semibold text-violet-400 block mb-1">Civic Context:</span>
                  {explanation.culturalContext}
                </div>
              )}

              {explanation.examples && explanation.examples.length > 0 && (
                <div>
                  <span className="text-xs font-semibold text-slate-400 block mb-1.5">Examples:</span>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                    {explanation.examples.map((ex, i) => (
                      <li key={i}>{ex}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-500">
              <BookOpen className="w-10 h-10 mb-2 opacity-40" />
              <p className="text-xs max-w-xs">
                Select a topic above or type a question to get simple, plain-language guidance.
              </p>
            </div>
          )}
        </div>

        {/* Safety Disclaimer Footer */}
        <div className="pt-4 mt-auto border-t border-slate-800 flex items-start gap-2 text-[11px] text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
          <span>{t("ai.disclaimer", "AI Census Guide provides read-only guidance. It will never alter your official responses.")}</span>
        </div>
      </div>
    </div>
  );
}
