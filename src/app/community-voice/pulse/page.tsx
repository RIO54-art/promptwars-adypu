"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { PulseMetrics, ProblemCategory, CommunityReport } from "@/types/community";
import { PulseHeatmap } from "@/components/community/PulseHeatmap";
import { ReportCard } from "@/components/community/ReportCard";
import { SkeletonLoader } from "@/components/common/SkeletonLoader";
import {
  BarChart3,
  Megaphone,
  Filter,
  RefreshCw,
  Layers,
  ShieldCheck,
  Plus,
} from "lucide-react";

export default function CommunityPulsePage() {
  const { t } = useI18n();
  const [metrics, setMetrics] = useState<PulseMetrics | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory | "ALL">("ALL");
  const [isLoading, setIsLoading] = useState(true);

  const fetchMetrics = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/community-voice/pulse");
      const data = await res.json();
      if (data.metrics) {
        setMetrics(data.metrics);
      }
    } catch (err) {
      console.warn("Failed to fetch pulse metrics:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  const filteredReports = metrics?.recentReports.filter((r) => {
    if (selectedCategory === "ALL") return true;
    return r.category === selectedCategory;
  }) || [];

  return (
    <div className="space-y-10 py-4 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-full text-xs font-semibold mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Civic Intelligence Aggregation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {t("community.pulseTitle", "Community Pulse Dashboard")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            {t("community.pulseSubtitle", "Aggregated civic insights and issue trends across wards. Reporter identities are 100% private.")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchMetrics}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
            title="Refresh metrics"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <Link
            href="/community-voice"
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-900/30"
          >
            <Plus className="w-4 h-4" />
            <span>Report Issue</span>
          </Link>
        </div>
      </div>

      {isLoading || !metrics ? (
        <div className="space-y-4">
          <SkeletonLoader className="h-28 w-full rounded-2xl" />
          <SkeletonLoader className="h-64 w-full rounded-2xl" />
        </div>
      ) : (
        <>
          {/* Top Metrics & Category Distribution Bars */}
          <PulseHeatmap
            metrics={metrics}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {/* Recent Reports Section */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <span>Recent Community Reports</span>
                <span className="text-xs font-semibold px-2 py-0.5 bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                  {filteredReports.length}
                </span>
              </h2>

              {/* Category Quick Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                <button
                  onClick={() => setSelectedCategory("ALL")}
                  className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap ${
                    selectedCategory === "ALL"
                      ? "bg-blue-600 text-white font-bold"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  All Categories
                </button>
                {(["ROADS", "WATER", "SANITATION", "STREETLIGHTS", "POWER", "INFRASTRUCTURE"] as ProblemCategory[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap ${
                      selectedCategory === cat
                        ? "bg-blue-600 text-white font-bold"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredReports.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/40 border border-slate-800 rounded-2xl text-slate-400 text-xs sm:text-sm">
                {t("community.noReports", "No reports submitted for this filter yet.")}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredReports.map((report) => (
                  <ReportCard key={report.id} report={report} />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* Privacy Notice */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>All reports are fully anonymized. No personal names or mobile numbers are ever exposed publicly.</span>
        </div>
      </div>
    </div>
  );
}
