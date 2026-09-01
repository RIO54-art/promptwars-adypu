"use client";

import React, { useState } from "react";
import { CommunityReport } from "@/types/community";
import { CategoryBadge, StatusBadge } from "@/components/common/StatusBadge";
import { ThumbsUp, MapPin, Layers, Calendar } from "lucide-react";

interface Props {
  report: CommunityReport;
  onUpvote?: (reportId: string) => void;
}

export function ReportCard({ report, onUpvote }: Props) {
  const [upvotes, setUpvotes] = useState(report.upvotesCount);
  const [hasUpvoted, setHasUpvoted] = useState(false);

  const handleUpvote = () => {
    if (!hasUpvoted) {
      setUpvotes((prev) => prev + 1);
      setHasUpvoted(true);
      onUpvote?.(report.id);
    }
  };

  const formattedDate = new Date(report.createdAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg space-y-3.5 hover:border-slate-700 transition-all flex flex-col justify-between">
      <div className="space-y-3">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CategoryBadge category={report.category} />
          <StatusBadge status={report.status} />
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="font-bold text-white text-base tracking-tight mb-1.5">{report.title}</h3>
          <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">{report.description}</p>
        </div>

        {/* Optional Image */}
        {report.imageUrl && (
          <div className="rounded-xl overflow-hidden border border-slate-800 max-h-48 bg-slate-950">
            <img src={report.imageUrl} alt={report.title} className="w-full h-40 object-cover" />
          </div>
        )}

        {/* Cluster / Duplicate Badge if aggregated */}
        {report.aiClusterId && (
          <div className="flex items-center gap-1.5 p-2 bg-blue-950/40 border border-blue-500/20 rounded-xl text-[11px] text-blue-300">
            <Layers className="w-3.5 h-3.5 flex-shrink-0 text-blue-400" />
            <span>Aggregated with related reports in this ward to prioritize civic action</span>
          </div>
        )}
      </div>

      {/* Footer Info & Upvote */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            <span className="truncate max-w-[140px] sm:max-w-[200px]">{report.locality}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-slate-500">
            <Calendar className="w-3 h-3" />
            <span>{formattedDate}</span>
          </div>
        </div>

        <button
          onClick={handleUpvote}
          disabled={hasUpvoted}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold transition-all text-xs ${
            hasUpvoted
              ? "bg-blue-600/30 text-blue-300 border border-blue-500/40"
              : "bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700"
          }`}
          aria-label={`Upvote report: currently ${upvotes} votes`}
        >
          <ThumbsUp className={`w-3.5 h-3.5 ${hasUpvoted ? "fill-blue-400 text-blue-400" : ""}`} />
          <span>{upvotes}</span>
        </button>
      </div>
    </article>
  );
}
