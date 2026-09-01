import React from "react";
import { ProblemCategory } from "@/types/community";
import {
  Car,
  Droplets,
  Trash2,
  Lightbulb,
  Zap,
  Building,
  CheckCircle2,
  Clock,
  Layers,
} from "lucide-react";

export function CategoryBadge({ category }: { category: ProblemCategory }) {
  const configs: Record<ProblemCategory, { label: string; bg: string; text: string; icon: any }> = {
    ROADS: { label: "Roads & Potholes", bg: "bg-amber-500/15 border-amber-500/30", text: "text-amber-300", icon: Car },
    WATER: { label: "Water Supply", bg: "bg-blue-500/15 border-blue-500/30", text: "text-blue-300", icon: Droplets },
    SANITATION: { label: "Sanitation & Waste", bg: "bg-emerald-500/15 border-emerald-500/30", text: "text-emerald-300", icon: Trash2 },
    STREETLIGHTS: { label: "Streetlights", bg: "bg-yellow-500/15 border-yellow-500/30", text: "text-yellow-300", icon: Lightbulb },
    POWER: { label: "Power & Grid", bg: "bg-rose-500/15 border-rose-500/30", text: "text-rose-300", icon: Zap },
    INFRASTRUCTURE: { label: "Public Infra", bg: "bg-purple-500/15 border-purple-500/30", text: "text-purple-300", icon: Building },
  };

  const config = configs[category] || configs.ROADS;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${config.bg} ${config.text}`}>
      <Icon className="w-3 h-3" />
      <span>{config.label}</span>
    </span>
  );
}

export function StatusBadge({ status }: { status: "OPEN" | "AGGREGATED" | "RESOLVED" }) {
  if (status === "RESOLVED") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
        <CheckCircle2 className="w-3 h-3" />
        <span>Resolved</span>
      </span>
    );
  }

  if (status === "AGGREGATED") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
        <Layers className="w-3 h-3" />
        <span>Aggregated Cluster</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
      <Clock className="w-3 h-3" />
      <span>Under Review</span>
    </span>
  );
}
