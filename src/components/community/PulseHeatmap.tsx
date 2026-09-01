"use client";

import React from "react";
import { PulseMetrics, ProblemCategory } from "@/types/community";
import { useI18n } from "@/lib/i18n/context";
import { CategoryBadge } from "@/components/common/StatusBadge";
import { TrendingUp, Layers, CheckCircle2, BarChart2 } from "lucide-react";

interface Props {
  metrics: PulseMetrics;
  selectedCategory: ProblemCategory | "ALL";
  onSelectCategory: (cat: ProblemCategory | "ALL") => void;
}

export function PulseHeatmap({ metrics, selectedCategory, onSelectCategory }: Props) {
  const { t } = useI18n();

  const categories: ProblemCategory[] = [
    "ROADS",
    "WATER",
    "SANITATION",
    "STREETLIGHTS",
    "POWER",
    "INFRASTRUCTURE",
  ];

  const total = metrics.totalReports || 1; // Prevent div by 0

  return (
    <div className="space-y-6">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg flex items-center gap-4">
          <div className="p-3 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
            <BarChart2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{metrics.totalReports}</div>
            <div className="text-xs text-slate-400 font-medium">
              {t("community.totalReports", "Total Community Reports")}
            </div>
          </div>
        </div>

        <div className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg flex items-center gap-4">
          <div className="p-3 bg-amber-600/20 text-amber-400 rounded-xl border border-amber-500/30">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-sm font-bold text-white truncate max-w-[150px]">
              {metrics.topCategory !== "NONE" ? metrics.topCategory : "N/A"}
            </div>
            <div className="text-xs text-slate-400 font-medium">
              {t("community.topCategory", "Top Reported Need")}
            </div>
          </div>
        </div>

        <div className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg flex items-center gap-4">
          <div className="p-3 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{metrics.aggregatedClusters}</div>
            <div className="text-xs text-slate-400 font-medium">
              {t("community.resolvedRate", "Aggregated Clusters")}
            </div>
          </div>
        </div>
      </div>

      {/* Category Visual Distribution Bars */}
      <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg space-y-4">
        <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
          <span>Civic Need Distribution by Category</span>
        </h3>

        <div className="space-y-3">
          {categories.map((cat) => {
            const count = metrics.categoryCounts[cat] || 0;
            const percentage = Math.round((count / total) * 100);
            const isSelected = selectedCategory === cat;

            return (
              <div
                key={cat}
                onClick={() => onSelectCategory(isSelected ? "ALL" : cat)}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-blue-600/15 border-blue-500/60 shadow-md"
                    : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5 text-xs">
                  <div className="flex items-center gap-2">
                    <CategoryBadge category={cat} />
                  </div>
                  <div className="flex items-center gap-2 font-semibold">
                    <span className="text-slate-300">{count} reports</span>
                    <span className="text-slate-500">({percentage}%)</span>
                  </div>
                </div>

                {/* Visual Bar */}
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-teal-400 rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(percentage, 4)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
