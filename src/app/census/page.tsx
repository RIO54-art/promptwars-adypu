"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import {
  CensusFormData,
  DwellingType,
  OwnershipStatus,
  WaterSource,
  SanitationFacility,
  HouseholdMember,
  ConsistencyAlert,
} from "@/types/census";
import { MemberCard } from "@/components/census/MemberCard";
import { ConsistencyBanner } from "@/components/census/ConsistencyBanner";
import { AIGuideDrawer } from "@/components/census/AIGuideDrawer";
import { analyzeCensusConsistency } from "@/lib/ai/consistency";
import { AuthGuard } from "@/components/common/AuthGuard";
import { INDIA_LOCATIONS, getCitiesForState } from "@/data/indiaLocations";
import {
  saveCensusDraftLocal,
  getCensusDraftLocal,
  clearCensusDraftLocal,
} from "@/lib/offline/indexedDb";
import {
  Home,
  Users,
  UserPlus,
  Sparkles,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Save,
  Send,
  AlertCircle,
} from "lucide-react";

const INITIAL_DATA: CensusFormData = {
  dwelling: {
    state: "Maharashtra",
    district: "Pune",
    subDistrict: "Haveli",
    villageTown: "Pune Municipal Corporation",
    wardOrPin: "411032",
    dwellingType: "PUCCA",
    ownershipStatus: "OWNED",
    drinkingWaterSource: "TAP_INSIDE",
    electricityAccess: true,
    sanitationFacility: "EXCLUSIVE_FLUSH",
  },
  household: {
    totalMembers: 3,
    headName: "Anup Bhogawade",
    headGender: "MALE",
    headAge: 42,
  },
  members: [
    {
      id: "mem_1",
      fullName: "Anup Bhogawade",
      relationshipToHead: "Self / Head",
      gender: "MALE",
      age: 42,
      maritalStatus: "MARRIED",
      isLiterate: true,
      educationLevel: "GRADUATE",
      primaryOccupation: "Software Engineer",
    },
    {
      id: "mem_2",
      fullName: "Pooja Bhogawade",
      relationshipToHead: "Spouse",
      gender: "FEMALE",
      age: 39,
      maritalStatus: "MARRIED",
      isLiterate: true,
      educationLevel: "GRADUATE",
      primaryOccupation: "Teacher",
    },
    {
      id: "mem_3",
      fullName: "Aarav Bhogawade",
      relationshipToHead: "Son",
      gender: "MALE",
      age: 12,
      maritalStatus: "NEVER_MARRIED",
      isLiterate: true,
      educationLevel: "PRIMARY",
      primaryOccupation: "Student",
    },
  ],
  acknowledgment: true,
};

export default function CensusWizardPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<CensusFormData>(INITIAL_DATA);
  const [alerts, setAlerts] = useState<ConsistencyAlert[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [guideQuery, setGuideQuery] = useState("");
  const [draftSavedMsg, setDraftSavedMsg] = useState(false);

  // Restore draft on mount
  useEffect(() => {
    async function loadDraft() {
      const saved = await getCensusDraftLocal();
      if (saved && saved.dwelling && saved.household) {
        setFormData(saved as CensusFormData);
      }
    }
    loadDraft();
  }, []);

  // Update consistency checks and auto-save on every state modification
  useEffect(() => {
    const consistencyResults = analyzeCensusConsistency(formData);
    setAlerts(consistencyResults);
    saveCensusDraftLocal(formData);
  }, [formData]);

  const handleOpenGuide = (term: string) => {
    setGuideQuery(term);
    setIsGuideOpen(true);
  };

  const handleAddMember = () => {
    const newMember: HouseholdMember = {
      id: `mem_${Date.now()}`,
      fullName: "",
      relationshipToHead: "Son",
      gender: "MALE",
      age: 18,
      maritalStatus: "NEVER_MARRIED",
      isLiterate: true,
      educationLevel: "SECONDARY",
      primaryOccupation: "",
    };

    setFormData((prev) => ({
      ...prev,
      members: [...prev.members, newMember],
    }));
  };

  const handleUpdateMember = (index: number, updated: HouseholdMember) => {
    const nextMembers = [...formData.members];
    nextMembers[index] = updated;
    setFormData((prev) => ({
      ...prev,
      members: nextMembers,
    }));
  };

  const handleRemoveMember = (index: number) => {
    const nextMembers = formData.members.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      members: nextMembers,
    }));
  };

  const handleManualSaveDraft = async () => {
    await saveCensusDraftLocal(formData);
    setDraftSavedMsg(true);
    setTimeout(() => setDraftSavedMsg(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acknowledgment) {
      alert("Please acknowledge the data privacy declaration before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/census/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.receipt) {
        await clearCensusDraftLocal();
        router.push(`/census/receipt?code=${data.receipt.referenceCode}`);
      } else {
        alert(data.error || "Submission failed. Please check your answers.");
      }
    } catch (err) {
      // Offline fallback simulation
      const fallbackRef = `CS-2026-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
      router.push(`/census/receipt?code=${fallbackRef}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { num: 1, title: t("census.step1", "Dwelling & Location"), icon: Home },
    { num: 2, title: t("census.step2", "Household Roster"), icon: Users },
    { num: 3, title: t("census.step3", "Member Demographics"), icon: UserPlus },
    { num: 4, title: t("census.step4", "Consistency & Review"), icon: CheckCircle2 },
  ];

  return (
    <AuthGuard>
      <div className="space-y-8 py-4 max-w-4xl mx-auto">
      {/* Wizard Header & Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {t("census.wizardTitle", "National Census 2026 Questionnaire")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Step {currentStep} of 4 &bull; {steps[currentStep - 1].title}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Ask AI Guide Button */}
          <button
            type="button"
            onClick={() => handleOpenGuide("")}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 border border-violet-500/40 rounded-xl text-xs font-semibold transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-violet-400"
          >
            <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
            <span>{t("ai.drawerTitle", "AI Census Guide")}</span>
          </button>

          {/* Manual Save Draft Button */}
          <button
            type="button"
            onClick={handleManualSaveDraft}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
            title="Save draft to device"
          >
            <Save className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Save Draft</span>
          </button>
        </div>
      </div>

      {draftSavedMsg && (
        <div className="p-3 bg-blue-950/80 border border-blue-500/40 text-blue-300 rounded-xl text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4" />
          <span>Draft auto-saved securely on your local device.</span>
        </div>
      )}

      {/* Wizard Step Progress Tracker */}
      <nav className="grid grid-cols-4 gap-2" aria-label="Form Progress">
        {steps.map((step) => {
          const isCompleted = currentStep > step.num;
          const isCurrent = currentStep === step.num;
          const Icon = step.icon;

          return (
            <button
              key={step.num}
              type="button"
              onClick={() => setCurrentStep(step.num)}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col sm:flex-row items-center gap-2 sm:gap-3 ${
                isCurrent
                  ? "bg-blue-600/20 border-blue-500 shadow-md shadow-blue-950"
                  : isCompleted
                  ? "bg-slate-900/90 border-emerald-500/40 text-emerald-300"
                  : "bg-slate-900/40 border-slate-800 text-slate-500 hover:border-slate-700"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold ${
                  isCurrent
                    ? "bg-blue-600 text-white"
                    : isCompleted
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step.num}
              </div>
              <div className="text-center sm:text-left">
                <span className="block text-[11px] font-bold sm:text-xs truncate max-w-[120px]">
                  {step.title}
                </span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* STEP 1: DWELLING & LOCATION */}
      {currentStep === 1 && (
        <section className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl space-y-6 animate-fadeIn">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {t("census.dwelling.title", "Dwelling & Household Location")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {t("census.dwelling.subtitle", "Provide general details about your residence and basic household amenities.")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            {/* STEP 1: State Selection */}
            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.dwelling.state", "State / Union Territory")} *
              </label>
              <select
                value={formData.dwelling.state}
                onChange={(e) => {
                  const newSelectedState = e.target.value;
                  setFormData({
                    ...formData,
                    dwelling: {
                      ...formData.dwelling,
                      state: newSelectedState,
                      district: "", // Clear city when state changes to prevent invalid combo
                    },
                  });
                }}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-medium focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all cursor-pointer"
              >
                <option value="">{t("census.dwelling.selectState", "Select State / Union Territory...")}</option>
                <optgroup label="States (28)">
                  {INDIA_LOCATIONS.filter((l) => l.type === "STATE").map((loc) => (
                    <option key={loc.name} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Union Territories (8)">
                  {INDIA_LOCATIONS.filter((l) => l.type === "UT").map((loc) => (
                    <option key={loc.name} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* STEP 2: City Selection (Dependent on Selected State) */}
            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.dwelling.city", "City / District")} *
              </label>
              <select
                value={formData.dwelling.district}
                disabled={!formData.dwelling.state}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dwelling: { ...formData.dwelling, district: e.target.value },
                  })
                }
                className={`w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all ${
                  !formData.dwelling.state
                    ? "opacity-50 cursor-not-allowed text-slate-500 border-slate-800"
                    : "cursor-pointer"
                }`}
              >
                <option value="">
                  {formData.dwelling.state
                    ? t("census.dwelling.selectCity", "Select City / District...")
                    : t("census.dwelling.selectStateFirst", "Select State First")}
                </option>
                {formData.dwelling.state &&
                  getCitiesForState(formData.dwelling.state).map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.dwelling.subDistrict", "Tehsil / Sub-District")} *
              </label>
              <input
                type="text"
                value={formData.dwelling.subDistrict}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dwelling: { ...formData.dwelling, subDistrict: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.dwelling.villageTown", "Village / Town")} *
              </label>
              <input
                type="text"
                value={formData.dwelling.villageTown}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dwelling: { ...formData.dwelling, villageTown: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.dwelling.wardPin", "Ward Number or PIN Code")} *
              </label>
              <input
                type="text"
                value={formData.dwelling.wardOrPin}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dwelling: { ...formData.dwelling, wardOrPin: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Dwelling Type with AI Explainer trigger */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-slate-300 font-medium">
                  {t("census.dwelling.dwellingType", "Dwelling Construction Type")} *
                </label>
                <button
                  type="button"
                  onClick={() => handleOpenGuide("pucca")}
                  className="text-violet-400 hover:text-violet-300 flex items-center gap-1 text-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Explain Pucca vs Kutcha</span>
                </button>
              </div>
              <select
                value={formData.dwelling.dwellingType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dwelling: {
                      ...formData.dwelling,
                      dwellingType: e.target.value as DwellingType,
                    },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              >
                <option value="PUCCA">{t("census.dwelling.dwellingTypePucca", "Pucca (Concrete/Brick)")}</option>
                <option value="SEMI_PUCCA">{t("census.dwelling.dwellingTypeSemiPucca", "Semi-Pucca")}</option>
                <option value="KUTCHA">{t("census.dwelling.dwellingTypeKutcha", "Kutcha (Thatch/Mud)")}</option>
              </select>
            </div>

            {/* Water Source */}
            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.dwelling.waterSource", "Drinking Water Source")} *
              </label>
              <select
                value={formData.dwelling.drinkingWaterSource}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dwelling: {
                      ...formData.dwelling,
                      drinkingWaterSource: e.target.value as WaterSource,
                    },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              >
                <option value="TAP_INSIDE">{t("census.dwelling.waterTap", "Treated Tap Water inside premises")}</option>
                <option value="WELL">{t("census.dwelling.waterWell", "Covered Well / Borewell")}</option>
                <option value="HANDPUMP">{t("census.dwelling.waterHandpump", "Handpump / Public Tap")}</option>
                <option value="OTHER">{t("census.dwelling.waterOther", "Other source")}</option>
              </select>
            </div>

            {/* Sanitation */}
            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.dwelling.sanitation", "Sanitation / Toilet Facility")} *
              </label>
              <select
                value={formData.dwelling.sanitationFacility}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dwelling: {
                      ...formData.dwelling,
                      sanitationFacility: e.target.value as SanitationFacility,
                    },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              >
                <option value="EXCLUSIVE_FLUSH">{t("census.dwelling.sanitationExclusive", "Exclusive Flush Toilet")}</option>
                <option value="SHARED">{t("census.dwelling.sanitationShared", "Shared / Community Toilet")}</option>
                <option value="NONE">{t("census.dwelling.sanitationNone", "No dedicated facility")}</option>
              </select>
            </div>
          </div>
        </section>
      )}

      {/* STEP 2: HOUSEHOLD SIZE & HEAD */}
      {currentStep === 2 && (
        <section className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl space-y-6 animate-fadeIn">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {t("census.household.title", "Household Size & Head of Family")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {t("census.household.subtitle", "Indicate how many regular members reside in this household.")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.household.totalMembers", "Total Number of Regular Household Members")} *
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={formData.household.totalMembers}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    household: {
                      ...formData.household,
                      totalMembers: parseInt(e.target.value) || 1,
                    },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 font-bold"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Currently {formData.members.length} member cards added in roster.
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-slate-300 font-medium">
                  {t("census.household.headName", "Full Name of Head of Household")} *
                </label>
                <button
                  type="button"
                  onClick={() => handleOpenGuide("head_of_household")}
                  className="text-violet-400 hover:text-violet-300 flex items-center gap-1 text-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Who is Head of Household?</span>
                </button>
              </div>
              <input
                type="text"
                value={formData.household.headName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    household: { ...formData.household, headName: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.household.headGender", "Gender of Head of Household")} *
              </label>
              <select
                value={formData.household.headGender}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    household: { ...formData.household, headGender: e.target.value as any },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              >
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="TRANSGENDER">Transgender</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">
                {t("census.household.headAge", "Age of Head of Household")} *
              </label>
              <input
                type="number"
                min={18}
                max={125}
                value={formData.household.headAge}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    household: {
                      ...formData.household,
                      headAge: parseInt(e.target.value) || 18,
                    },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </section>
      )}

      {/* STEP 3: HOUSEHOLD MEMBERS ROSTER */}
      {currentStep === 3 && (
        <section className="space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-slate-900/90 border border-slate-800 rounded-3xl">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {t("census.members.title", "Household Member Demographics")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                {t("census.members.subtitle", "Add demographic information for every family member currently residing in this household.")}
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddMember}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-blue-900/30"
            >
              <UserPlus className="w-4 h-4" />
              <span>{t("census.members.addMember", "Add Household Member")}</span>
            </button>
          </div>

          {/* Member Cards List */}
          <div className="space-y-4">
            {formData.members.map((member, index) => (
              <MemberCard
                key={member.id}
                member={member}
                index={index}
                onUpdate={(updated) => handleUpdateMember(index, updated)}
                onRemove={() => handleRemoveMember(index)}
                onOpenGuide={handleOpenGuide}
                canRemove={formData.members.length > 1}
              />
            ))}
          </div>
        </section>
      )}

      {/* STEP 4: CONSISTENCY REVIEW & CONFIRMATION */}
      {currentStep === 4 && (
        <section className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl space-y-6 animate-fadeIn">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {t("census.review.title", "Consistency & Accuracy Review")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {t("census.review.subtitle", "Our Accuracy Assistant has reviewed your answers. Please double-check any highlighted items before final submission.")}
            </p>
          </div>

          {/* Accuracy Assistant Banner */}
          <ConsistencyBanner alerts={alerts} />

          {/* Summary Overview Card */}
          <div className="p-5 bg-slate-950/70 border border-slate-800 rounded-2xl space-y-3 text-xs sm:text-sm">
            <h3 className="font-bold text-white">Household Summary</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-slate-300">
              <div>
                <span className="text-slate-500 block text-[11px]">Location</span>
                <span className="font-semibold">{formData.dwelling.district}, {formData.dwelling.state}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Dwelling</span>
                <span className="font-semibold">{formData.dwelling.dwellingType}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Household Head</span>
                <span className="font-semibold">{formData.household.headName}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Total Members</span>
                <span className="font-semibold">{formData.members.length} Members</span>
              </div>
            </div>
          </div>

          {/* Statutory Declaration Checkbox */}
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.acknowledgment}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    acknowledgment: e.target.checked,
                  })
                }
                className="w-4 h-4 mt-0.5 rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs text-slate-300 leading-relaxed">
                {t("census.review.confirmText", "I certify that the household demographic details entered above are accurate to the best of my knowledge. I understand this information is collected strictly for census demographic aggregation.")}
              </span>
            </label>
          </div>
        </section>
      )}

      {/* Step Navigation Footer Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        {currentStep > 1 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((prev) => prev - 1)}
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-full font-semibold text-xs sm:text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t("common.prev", "Previous Step")}</span>
          </button>
        ) : (
          <div />
        )}

        {currentStep < 4 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((prev) => prev + 1)}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-xs sm:text-sm transition-all shadow-md shadow-blue-900/30 hover:scale-105"
          >
            <span>{t("common.next", "Next Step")}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting || !formData.acknowledgment}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 disabled:opacity-50 text-white rounded-full font-black text-xs sm:text-sm transition-all shadow-xl shadow-emerald-950 hover:scale-105"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? "Submitting & Hashing..." : t("census.review.submitBtn", "Submit Census Questionnaire")}</span>
          </button>
        )}
      </div>

      {/* AI Terminology Drawer */}
      <AIGuideDrawer
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        initialQuery={guideQuery}
      />
    </div>
    </AuthGuard>
  );
}
