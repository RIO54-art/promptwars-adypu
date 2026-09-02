"use client";

import { useState, useEffect, useCallback } from "react";
import { SupportedLanguage } from "@/types/i18n";

const LANG_MAP: Record<SupportedLanguage, string> = {
  en: "en-IN",
  hi: "hi-IN",
  mr: "mr-IN",
};

export function useSpeech() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeText, setActiveText] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsSupported(false);
    }
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveText(null);
  }, []);

  const speak = useCallback(
    (text: string, language: SupportedLanguage) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setIsSupported(false);
        return;
      }

      // If currently playing the same text, stop it
      if (isPlaying && activeText === text) {
        stop();
        return;
      }

      // Cancel ongoing speech
      window.speechSynthesis.cancel();

      // Clean text of extra markdown/HTML
      const cleanText = text.replace(/<[^>]*>?/gm, "").trim();
      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = LANG_MAP[language] || "en-IN";
      utterance.rate = 0.95;
      utterance.pitch = 1.0;

      // Select matching voice if available
      const voices = window.speechSynthesis.getVoices();
      const matchingVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith(utterance.lang.toLowerCase())
      );
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }

      utterance.onstart = () => {
        setIsPlaying(true);
        setActiveText(text);
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setActiveText(null);
      };

      utterance.onerror = (e) => {
        console.warn("Speech synthesis error:", e);
        setIsPlaying(false);
        setActiveText(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [isPlaying, activeText, stop]
  );

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    speak,
    stop,
    isPlaying,
    activeText,
    isSupported,
  };
}
