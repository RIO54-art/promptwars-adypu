export type ProblemCategory =
  | "ROADS"
  | "WATER"
  | "SANITATION"
  | "STREETLIGHTS"
  | "POWER"
  | "INFRASTRUCTURE";

export interface CommunityReport {
  id: string;
  userId?: string;
  category: ProblemCategory;
  title: string;
  description: string;
  state: string;
  district: string;
  locality: string;
  latitude?: number;
  longitude?: number;
  imageUrl?: string;
  aiClusterId?: string;
  aiSeverityScore: number;
  status: "OPEN" | "AGGREGATED" | "RESOLVED";
  upvotesCount: number;
  createdAt: string;
}

export interface PulseMetrics {
  totalReports: number;
  topCategory: ProblemCategory | "NONE";
  categoryCounts: Record<ProblemCategory, number>;
  aggregatedClusters: number;
  recentReports: CommunityReport[];
}
