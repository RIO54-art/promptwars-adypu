"use client";

import React, { useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n/context";
import { SUPPORTED_LANGUAGES, SupportedLanguage } from "@/types/i18n";
import { Globe, Check, X } from "lucide-react";

export function LanguageModal() {
  const { language, setLanguage, isLanguageModalOpen, closeLanguageModal, t } = useI18n();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isLanguageModalOpen) {
        closeLanguageModal();
      }
    };
    if (isLanguageModalOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isLanguageModalOpen, closeLanguageModal]);

  if (!isLanguageModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-lg p-6 bg-slate-900 border border-slate-700/70 rounded-2xl shadow-2xl text-slate-100 animate-scaleUp"
      >
        {/* Close Button */}
        <button
          onClick={closeLanguageModal}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Close language selection dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <h2 id="lang-modal-title" className="text-xl font-bold tracking-tight text-white">
              {t("langModal.title", "Select Your Preferred Language")}
            </h2>
            <p className="text-sm text-slate-400">
              {t("langModal.subtitle", "Choose the language you are most comfortable with.")}
            </p>
          </div>
        </div>

        {/* Language Options Grid */}
        <div className="grid gap-3 my-6">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  closeLanguageModal();
                }}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all text-left group focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isSelected
                    ? "bg-blue-600/20 border-blue-500/80 shadow-md shadow-blue-900/30"
                    : "bg-slate-800/60 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-2xl" role="img" aria-label={lang.name}>
                    {lang.flag}
                  </span>
                  <div>
                    <div className="font-semibold text-white text-base group-hover:text-blue-400 transition-colors">
                      {lang.nativeName}
                    </div>
                    <div className="text-xs text-slate-400">{lang.name}</div>
                  </div>
                </div>

                {isSelected ? (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-blue-300 bg-blue-500/20 border border-blue-400/40 rounded-full">
                    <Check className="w-3.5 h-3.5" />
                    <span>{t("langModal.badge", "Active")}</span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-500 group-hover:text-slate-300 transition-colors">
                    {t("langModal.selectPrompt", "Select")} &rarr;
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
          <span>{t("app.name", "CensusSaathi")} &bull; Multilingual Civic System</span>
          <button
            onClick={closeLanguageModal}
            className="px-4 py-2 font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors focus:ring-2 focus:ring-blue-400"
          >
            {t("langModal.confirm", "Continue")}
          </button>
        </div>
      </div>
    </div>
  );
}
