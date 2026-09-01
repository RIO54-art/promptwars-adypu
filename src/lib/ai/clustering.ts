import { ProblemCategory, CommunityReport } from "@/types/community";
import { queries } from "@/lib/db/queries";

export interface ClassificationResult {
  predictedCategory: ProblemCategory;
  severityScore: number;
  isLikelyDuplicate: boolean;
  matchedClusterId?: string;
  duplicateMessage?: string;
}

const CATEGORY_KEYWORDS: Record<ProblemCategory, string[]> = {
  ROADS: ["road", "pothole", "tar", "asphalt", "traffic", "crater", "highway", "lane", "रस्ता", "सड़क", "गड्ढा", "मार्ग"],
  WATER: ["water", "leak", "pipeline", "tap", "drainage", "drinking water", "supply", "borewell", "पाणी", "जल", "नल", "गंदा पानी"],
  SANITATION: ["garbage", "trash", "waste", "cleanliness", "dump", "smell", "drain", "sewage", "कचरा", "सफाई", "गंदगी", "नाली"],
  STREETLIGHTS: ["streetlight", "light", "dark", "lamp", "pole", "night safety", "bulb", "दिवा", "लाइट", "अंधेरा", "स्ट्रीट लाइट"],
  POWER: ["power", "electricity", "voltage", "blackout", "transformer", "wire", "spark", "वीज", "बिजली", "करंट", "कटौती"],
  INFRASTRUCTURE: ["bridge", "park", "school", "hospital", "wall", "footpath", "building", "इमारत", "भवन", "पुल", "फुटपाथ"],
};

export function classifyCommunityReport(params: {
  title: string;
  description: string;
  district: string;
  locality: string;
  declaredCategory?: ProblemCategory;
}): ClassificationResult {
  const text = `${params.title} ${params.description}`.toLowerCase();

  // 1. Determine best matched category
  let bestCategory: ProblemCategory = params.declaredCategory || "ROADS";
  let maxKeywordHits = 0;

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let hits = 0;
    for (const kw of keywords) {
      if (text.includes(kw.toLowerCase())) {
        hits += 1;
      }
    }
    if (hits > maxKeywordHits) {
      maxKeywordHits = hits;
      bestCategory = category as ProblemCategory;
    }
  }

  // 2. Compute severity score based on urgency indicators
  let severityScore = 0.5;
  const highUrgencyKeywords = ["danger", "accident", "severe", "overflow", "toxic", "broken", "emergency", "खतरा", "दुर्घटना", "गंभीर", "धोकादायक"];
  for (const uk of highUrgencyKeywords) {
    if (text.includes(uk)) {
      severityScore = Math.min(1.0, severityScore + 0.15);
    }
  }

  // 3. Duplicate / Cluster Detection
  const existingReports = queries.getCommunityReports();
  let isLikelyDuplicate = false;
  let matchedClusterId: string | undefined;
  let duplicateMessage: string | undefined;

  const normalizedLocality = params.locality.toLowerCase().trim();

  for (const report of existingReports) {
    const reportLoc = report.locality.toLowerCase().trim();
    // Same category and same locality or district
    if (report.category === bestCategory && (reportLoc.includes(normalizedLocality) || normalizedLocality.includes(reportLoc))) {
      isLikelyDuplicate = true;
      matchedClusterId = report.aiClusterId || `cluster-${report.id}`;
      duplicateMessage = `Similar ${bestCategory} reports already exist in ${params.locality}. Your report is being aggregated to highlight civic priority.`;
      break;
    }
  }

  if (!matchedClusterId) {
    matchedClusterId = `cluster-${Date.now().toString(36)}`;
  }

  return {
    predictedCategory: bestCategory,
    severityScore: Number(severityScore.toFixed(2)),
    isLikelyDuplicate,
    matchedClusterId,
    duplicateMessage,
  };
}
