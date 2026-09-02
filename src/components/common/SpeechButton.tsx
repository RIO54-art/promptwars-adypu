"use client";

import React from "react";
import { Volume2, Square, VolumeX } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { useSpeech } from "@/hooks/useSpeech";

interface SpeechButtonProps {
  text: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function SpeechButton({ text, label, size = "sm", className = "" }: SpeechButtonProps) {
  const { language, t } = useI18n();
  const { speak, stop, isPlaying, activeText, isSupported } = useSpeech();

  const isCurrentTextPlaying = isPlaying && activeText === text;

  if (!isSupported) {
    return (
      <span
        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-slate-500 bg-slate-900 border border-slate-800 rounded-full"
        title="Speech synthesis not supported in this browser"
      >
        <VolumeX className="w-3 h-3 text-slate-500" />
        <span>Audio unavailable</span>
      </span>
    );
  }

  const handleClick = () => {
    if (isCurrentTextPlaying) {
      stop();
    } else {
      speak(text, language);
    }
  };

  const getSpeechLabel = () => {
    if (isCurrentTextPlaying) {
      return t("common.stopSpeech", "Stop Audio");
    }
    return label || t("common.listenSpeech", "Listen");
  };

  const sizeClasses =
    size === "sm"
      ? "px-2.5 py-1 text-xs gap-1.5"
      : size === "md"
      ? "px-3.5 py-1.5 text-xs gap-2"
      : "px-4 py-2 text-sm gap-2";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={getSpeechLabel()}
      className={`inline-flex items-center font-medium rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${sizeClasses} ${
        isCurrentTextPlaying
          ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm animate-pulse"
          : "bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:text-white"
      } ${className}`}
    >
      {isCurrentTextPlaying ? (
        <Square className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
      ) : (
        <Volume2 className="w-3.5 h-3.5 text-blue-400" />
      )}
      <span>{getSpeechLabel()}</span>
    </button>
  );
}
