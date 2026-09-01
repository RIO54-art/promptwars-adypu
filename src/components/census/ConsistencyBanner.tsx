"use client";

import React from "react";
import { useI18n } from "@/lib/i18n/context";
import { ConsistencyAlert } from "@/types/census";
import { AlertCircle, CheckCircle2, HelpCircle } from "lucide-react";

interface Props {
  alerts: ConsistencyAlert[];
}

export function ConsistencyBanner({ alerts }: Props) {
  const { language, t } = useI18n();

  if (alerts.length === 0) {
    return (
      <div className="flex items-center gap-3 p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-2xl text-emerald-300 text-xs sm:text-sm animate-fadeIn">
        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
        <div>
          <span className="font-semibold block">{t("census.review.allGood", "All consistency checks passed!")}</span>
          <span className="text-[11px] text-emerald-400/80">Your demographic information is coherent and complete.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-amber-950/40 border border-amber-500/40 rounded-2xl space-y-3 animate-fadeIn">
      <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm">
        <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
        <span>{t("census.review.warningHeading", "Please Review the Following Details")}</span>
      </div>

      <div className="space-y-2">
        {alerts.map((alert) => {
          const msg = alert.message[language] || alert.message.en;
          return (
            <div
              key={alert.id}
              className="flex items-start gap-2.5 p-3 bg-slate-900/80 border border-amber-500/20 rounded-xl text-xs text-slate-200"
            >
              <HelpCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1 space-y-1">
                <p className="font-medium text-amber-200">{msg}</p>
                {alert.suggestedAction && (
                  <p className="text-[11px] text-slate-400">Suggestion: {alert.suggestedAction}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
