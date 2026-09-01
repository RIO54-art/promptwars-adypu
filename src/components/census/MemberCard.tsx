"use client";

import React from "react";
import { useI18n } from "@/lib/i18n/context";
import { HouseholdMember, Gender, MaritalStatus, EducationLevel } from "@/types/census";
import { Trash2, UserCheck, HelpCircle } from "lucide-react";

interface Props {
  member: HouseholdMember;
  index: number;
  onUpdate: (updated: HouseholdMember) => void;
  onRemove: () => void;
  onOpenGuide: (term: string) => void;
  canRemove: boolean;
}

export function MemberCard({ member, index, onUpdate, onRemove, onOpenGuide, canRemove }: Props) {
  const { t } = useI18n();

  const handleChange = (field: keyof HouseholdMember, value: any) => {
    onUpdate({
      ...member,
      [field]: value,
    });
  };

  return (
    <div className="p-5 bg-slate-900/90 border border-slate-700/80 rounded-2xl shadow-lg space-y-4 transition-all hover:border-slate-600">
      {/* Card Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center font-bold text-xs">
            {index + 1}
          </div>
          <span className="font-semibold text-white text-sm">
            {member.fullName || `${t("census.members.memberHeading", "Member #")}${index + 1}`}
          </span>
          {member.relationshipToHead.toLowerCase().includes("head") && (
            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 text-[10px] font-bold rounded-full border border-blue-400/30 flex items-center gap-1">
              <UserCheck className="w-3 h-3" /> Head
            </span>
          )}
        </div>

        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
            aria-label={`Remove member ${index + 1}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t("census.members.removeMember", "Remove")}</span>
          </button>
        )}
      </div>

      {/* Form Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        {/* Full Name */}
        <div>
          <label className="block text-slate-300 font-medium mb-1">
            {t("census.members.fullName", "Full Legal Name")} *
          </label>
          <input
            type="text"
            value={member.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            placeholder="e.g. Ramesh Patil"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          />
        </div>

        {/* Relationship to Head */}
        <div>
          <label className="block text-slate-300 font-medium mb-1">
            {t("census.members.relation", "Relationship to Head")} *
          </label>
          <select
            value={member.relationshipToHead}
            onChange={(e) => handleChange("relationshipToHead", e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          >
            <option value="Self / Head">Self (Head of Household)</option>
            <option value="Spouse">Spouse (Husband / Wife)</option>
            <option value="Son">Son</option>
            <option value="Daughter">Daughter</option>
            <option value="Father / Mother">Father / Mother</option>
            <option value="Brother / Sister">Brother / Sister</option>
            <option value="Grandchild">Grandson / Granddaughter</option>
            <option value="Other Relative">Other Relative / Non-relative</option>
          </select>
        </div>

        {/* Gender */}
        <div>
          <label className="block text-slate-300 font-medium mb-1">
            {t("census.members.gender", "Gender")} *
          </label>
          <select
            value={member.gender}
            onChange={(e) => handleChange("gender", e.target.value as Gender)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          >
            <option value="MALE">{t("census.members.genderMale", "Male")}</option>
            <option value="FEMALE">{t("census.members.genderFemale", "Female")}</option>
            <option value="TRANSGENDER">{t("census.members.genderTransgender", "Transgender")}</option>
            <option value="OTHER">{t("census.members.genderOther", "Other")}</option>
          </select>
        </div>

        {/* Age */}
        <div>
          <label className="block text-slate-300 font-medium mb-1">
            {t("census.members.age", "Age (Completed Years)")} *
          </label>
          <input
            type="number"
            min={0}
            max={125}
            value={member.age}
            onChange={(e) => handleChange("age", parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          />
        </div>

        {/* Marital Status */}
        <div>
          <label className="block text-slate-300 font-medium mb-1">
            {t("census.members.maritalStatus", "Marital Status")} *
          </label>
          <select
            value={member.maritalStatus}
            onChange={(e) => handleChange("maritalStatus", e.target.value as MaritalStatus)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          >
            <option value="NEVER_MARRIED">{t("census.members.maritalNever", "Never Married")}</option>
            <option value="MARRIED">{t("census.members.maritalMarried", "Currently Married")}</option>
            <option value="WIDOWED">{t("census.members.maritalWidowed", "Widowed")}</option>
            <option value="DIVORCED">{t("census.members.maritalDivorced", "Divorced / Separated")}</option>
          </select>
        </div>

        {/* Education Level */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-slate-300 font-medium">
              {t("census.members.education", "Education Level")} *
            </label>
            <button
              type="button"
              onClick={() => onOpenGuide("education")}
              className="text-blue-400 hover:text-blue-300"
              title="Explain educational categories"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
          </div>
          <select
            value={member.educationLevel}
            onChange={(e) => handleChange("educationLevel", e.target.value as EducationLevel)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          >
            <option value="NONE">{t("census.members.eduNone", "No formal schooling")}</option>
            <option value="PRIMARY">{t("census.members.eduPrimary", "Primary / Middle School")}</option>
            <option value="SECONDARY">{t("census.members.eduSecondary", "Secondary / Higher Secondary (10th/12th)")}</option>
            <option value="GRADUATE">{t("census.members.eduGraduate", "Graduate / Bachelor's Degree")}</option>
            <option value="POSTGRADUATE">{t("census.members.eduPostgraduate", "Postgraduate / Doctorate")}</option>
          </select>
        </div>

        {/* Primary Occupation */}
        <div className="sm:col-span-2 lg:col-span-3">
          <div className="flex items-center justify-between mb-1">
            <label className="text-slate-300 font-medium">
              {t("census.members.occupation", "Primary Economic Activity / Occupation")} *
            </label>
            <button
              type="button"
              onClick={() => onOpenGuide("primary_occupation")}
              className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-[11px]"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>What counts as primary occupation?</span>
            </button>
          </div>
          <input
            type="text"
            value={member.primaryOccupation}
            onChange={(e) => handleChange("primaryOccupation", e.target.value)}
            placeholder="e.g. Farmer, School Teacher, Software Developer, Shopkeeper, Homemaker, Student"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          />
        </div>
      </div>
    </div>
  );
}
