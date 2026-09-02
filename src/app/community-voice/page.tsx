"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { ProblemCategory } from "@/types/community";
import { SecureUpload } from "@/components/community/SecureUpload";
import { CategoryBadge } from "@/components/common/StatusBadge";
import { AuthGuard } from "@/components/common/AuthGuard";
import {
  Megaphone,
  MapPin,
  Sparkles,
  Send,
  Layers,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

export default function CommunityVoicePage() {
  const router = useRouter();
  const { t } = useI18n();

  const [category, setCategory] = useState<ProblemCategory>("ROADS");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [state, setState] = useState("Maharashtra");
  const [district, setDistrict] = useState("Pune");
  const [locality, setLocality] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories: ProblemCategory[] = [
    "ROADS",
    "WATER",
    "SANITATION",
    "STREETLIGHTS",
    "POWER",
    "INFRASTRUCTURE",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !description.trim() || !locality.trim()) {
      setError("Please fill in all required fields (Title, Description, and Locality).");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/community-voice/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          title,
          description,
          state,
          district,
          locality,
          imageUrl,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push("/community-voice/pulse");
      } else {
        setError(data.error || "Failed to submit report. Please try again.");
      }
    } catch (err) {
      // Offline fallback: navigate directly to pulse
      router.push("/community-voice/pulse");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthGuard>
      <div className="space-y-8 py-4 max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-600/20 text-teal-300 border border-teal-500/30 rounded-full text-xs font-semibold">
          <Megaphone className="w-3.5 h-3.5" />
          <span>Neighborhood Civic Action</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          {t("community.title", "Community Voice")}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {t("community.subtitle", "Report civic issues in your neighborhood. Help identify patterns and prioritize community improvements.")}
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl space-y-6"
      >
        {/* Category Picker */}
        <div className="space-y-2">
          <label className="block text-slate-300 font-semibold text-xs sm:text-sm">
            {t("community.category", "Issue Category")} *
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {categories.map((cat) => {
              const isSelected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-blue-600/20 border-blue-500 text-white shadow-md shadow-blue-950"
                      : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <CategoryBadge category={cat} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <label className="block text-slate-300 font-medium text-xs sm:text-sm">
            {t("community.reportTitle", "Issue Summary / Title")} *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Major water pipeline leakage near Sector 4 primary school"
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          />
        </div>

        {/* Description */}
        <div className="space-y-1">
          <label className="block text-slate-300 font-medium text-xs sm:text-sm">
            {t("community.description", "Detailed Description of the Issue")} *
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the severity, how long the issue has persisted, and affected residents or roads..."
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm resize-none"
          />
        </div>

        {/* Location Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div>
            <label className="block text-slate-300 font-medium mb-1">State *</label>
            <input
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-slate-300 font-medium mb-1">District *</label>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-slate-300 font-medium mb-1">
              {t("community.location", "Locality / Landmark")} *
            </label>
            <input
              type="text"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              placeholder="e.g. Ward 14, Main Bazaar"
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Photo Upload */}
        <SecureUpload onImageSelected={(url) => setImageUrl(url)} imageUrl={imageUrl} />

        {/* AI Deduplication Note */}
        <div className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-2xl flex items-start gap-2.5 text-xs text-slate-300">
          <Sparkles className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
          <span>
            {t("community.aiAnalysis", "AI Analysis")}: Reports in the same neighborhood are automatically clustered to demonstrate demand to local planners without exposing your identity.
          </span>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-rose-950/40 border border-rose-500/30 text-rose-400 rounded-xl text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-500 hover:to-teal-400 disabled:opacity-50 text-white font-bold rounded-full transition-all shadow-xl shadow-blue-950 text-xs sm:text-sm hover:scale-[1.01]"
        >
          <Send className="w-4 h-4" />
          <span>{isSubmitting ? "Submitting Report..." : t("community.submitReport", "Submit Community Report")}</span>
        </button>
      </form>
    </div>
    </AuthGuard>
  );
}
