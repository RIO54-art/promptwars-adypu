"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { SupportedLanguage } from "@/types/i18n";
import en from "./en.json";
import hi from "./hi.json";
import mr from "./mr.json";

const dictionaries: Record<SupportedLanguage, any> = {
  en,
  hi,
  mr,
};

interface I18nContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string, fallback?: string) => string;
  isLanguageModalOpen: boolean;
  openLanguageModal: () => void;
  closeLanguageModal: () => void;
  hasSelectedInitialLang: boolean;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<SupportedLanguage>("en");
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState<boolean>(false);
  const [hasSelectedInitialLang, setHasSelectedInitialLang] = useState<boolean>(false);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  useEffect(() => {
    setIsHydrated(true);
    try {
      const savedLang = localStorage.getItem("censussaathi_lang") as SupportedLanguage | null;
      if (savedLang && (savedLang === "en" || savedLang === "hi" || savedLang === "mr")) {
        setLanguageState(savedLang);
        setHasSelectedInitialLang(true);
      } else {
        // Automatically prompt user with language selection on first visit
        setIsLanguageModalOpen(true);
        setHasSelectedInitialLang(false);
      }
    } catch {
      // LocalStorage access fallback
      setIsLanguageModalOpen(true);
    }
  }, []);

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    setHasSelectedInitialLang(true);
    try {
      localStorage.setItem("censussaathi_lang", lang);
    } catch {}
  };

  const openLanguageModal = () => setIsLanguageModalOpen(true);
  const closeLanguageModal = () => setIsLanguageModalOpen(false);

  const t = (key: string, fallback?: string): string => {
    const dict = dictionaries[language] || dictionaries.en;
    const keys = key.split(".");
    let current: any = dict;

    for (const k of keys) {
      if (current && typeof current === "object" && k in current) {
        current = current[k];
      } else {
        // Fallback to English dictionary if key missing in target language
        let enCurrent: any = dictionaries.en;
        for (const ek of keys) {
          if (enCurrent && typeof enCurrent === "object" && ek in enCurrent) {
            enCurrent = enCurrent[ek];
          } else {
            return fallback || key;
          }
        }
        return typeof enCurrent === "string" ? enCurrent : fallback || key;
      }
    }

    return typeof current === "string" ? current : fallback || key;
  };

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isLanguageModalOpen,
        openLanguageModal,
        closeLanguageModal,
        hasSelectedInitialLang,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
