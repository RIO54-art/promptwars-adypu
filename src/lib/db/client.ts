import fs from "fs";
import path from "path";
import { User } from "@/types/user";
import { CensusFormData, SubmissionReceipt } from "@/types/census";
import { CommunityReport } from "@/types/community";

export interface StoredOtp {
  id: string;
  phoneNumber: string;
  codeHash: string;
  purpose: string;
  attemptsRemaining: number;
  expiresAt: number; // unix timestamp ms
  isConsumed: boolean;
  createdAt: number;
}

export interface StoredCensusSubmission {
  id: string;
  userId: string;
  referenceCode: string;
  submissionHash: string;
  formData: CensusFormData;
  submittedAt: string;
  status: "SUBMITTED" | "VERIFIED";
}

export interface AuditLogEntry {
  id: string;
  eventType: string;
  actorId?: string;
  ipHash: string;
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface DatabaseSchema {
  users: Record<string, User & { passwordHash: string }>;
  otps: Record<string, StoredOtp>;
  submissions: Record<string, StoredCensusSubmission>;
  drafts: Record<string, { userId: string; data: Partial<CensusFormData>; updatedAt: string }>;
  reports: Record<string, CommunityReport>;
  auditLogs: AuditLogEntry[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "censussaathi_db.json");

function initialSchema(): DatabaseSchema {
  return {
    users: {},
    otps: {},
    submissions: {},
    drafts: {},
    reports: {
      "sample-rep-1": {
        id: "sample-rep-1",
        category: "ROADS",
        title: "Severe Potholes on Main Market Road",
        description: "Large deep potholes near the bus stop causing severe traffic slowdowns and waterlogging during monsoon.",
        state: "Maharashtra",
        district: "Pune",
        locality: "Ward 14, Lohegaon",
        imageUrl: "",
        aiClusterId: "cluster-pune-roads-1",
        aiSeverityScore: 0.85,
        status: "AGGREGATED",
        upvotesCount: 14,
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      "sample-rep-2": {
        id: "sample-rep-2",
        category: "WATER",
        title: "Low Pressure Drinking Water Supply",
        description: "Municipal pipeline water pressure has dropped significantly over the past week in residential sector 3.",
        state: "Maharashtra",
        district: "Pune",
        locality: "Ward 14, Dhanori",
        imageUrl: "",
        aiClusterId: "cluster-pune-water-1",
        aiSeverityScore: 0.7,
        status: "OPEN",
        upvotesCount: 8,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      "sample-rep-3": {
        id: "sample-rep-3",
        category: "STREETLIGHTS",
        title: "Non-functional Streetlights on Station Road",
        description: "Four consecutive streetlights are dark after 7 PM, creating safety concerns for pedestrians and commuters.",
        state: "Maharashtra",
        district: "Pune",
        locality: "Ward 12, Vishrantwadi",
        imageUrl: "",
        aiClusterId: "cluster-pune-lights-1",
        aiSeverityScore: 0.65,
        status: "OPEN",
        upvotesCount: 6,
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      },
    },
    auditLogs: [],
  };
}

class DatabaseClient {
  private cache: DatabaseSchema | null = null;

  constructor() {
    this.ensureDbExists();
  }

  private ensureDbExists(): void {
    if (!fs.existsSync(DATA_DIR)) {
      try {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      } catch {}
    }

    if (!fs.existsSync(DB_FILE)) {
      const initial = initialSchema();
      try {
        fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
        this.cache = initial;
      } catch {}
    }
  }

  public read(): DatabaseSchema {
    if (this.cache) return this.cache;
    this.ensureDbExists();
    try {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      this.cache = JSON.parse(raw);
      return this.cache!;
    } catch {
      const fallback = initialSchema();
      this.cache = fallback;
      return fallback;
    }
  }

  public write(data: DatabaseSchema): void {
    this.cache = data;
    this.ensureDbExists();
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
    } catch (err) {
      console.error("Database write error:", err);
    }
  }
}

export const db = new DatabaseClient();
