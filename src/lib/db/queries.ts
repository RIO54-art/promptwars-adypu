import crypto from "crypto";
import { db, StoredOtp, StoredCensusSubmission, AuditLogEntry } from "./client";
import { User, UserRole } from "@/types/user";
import { CensusFormData, SubmissionReceipt } from "@/types/census";
import { CommunityReport, ProblemCategory, PulseMetrics } from "@/types/community";

export const queries = {
  // === USER OPERATIONS ===
  getUserByPhone(phoneNumber: string): (User & { passwordHash: string }) | null {
    const data = db.read();
    for (const user of Object.values(data.users)) {
      if (user.phoneNumber === phoneNumber) {
        return user;
      }
    }
    return null;
  },

  getUserById(id: string): User | null {
    const data = db.read();
    const user = data.users[id];
    if (!user) return null;
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  },

  createUser(params: { phoneNumber: string; fullName: string; passwordHash: string; role?: UserRole }): User {
    const data = db.read();
    const id = "usr_" + crypto.randomBytes(8).toString("hex");
    const newUser: User & { passwordHash: string } = {
      id,
      phoneNumber: params.phoneNumber,
      fullName: params.fullName,
      passwordHash: params.passwordHash,
      role: params.role || "CITIZEN",
      isPhoneVerified: false,
      createdAt: new Date().toISOString(),
    };
    data.users[id] = newUser;
    db.write(data);

    const { passwordHash, ...safeUser } = newUser;
    return safeUser;
  },

  markUserPhoneVerified(userId: string): void {
    const data = db.read();
    if (data.users[userId]) {
      data.users[userId].isPhoneVerified = true;
      db.write(data);
    }
  },

  // === OTP OPERATIONS ===
  createOtp(phoneNumber: string, code: string, purpose: string): StoredOtp {
    const data = db.read();
    const id = "otp_" + crypto.randomBytes(8).toString("hex");
    const codeHash = crypto.createHash("sha256").update(code).digest("hex");
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    const newOtp: StoredOtp = {
      id,
      phoneNumber,
      codeHash,
      purpose,
      attemptsRemaining: 3,
      expiresAt,
      isConsumed: false,
      createdAt: Date.now(),
    };

    data.otps[id] = newOtp;
    db.write(data);
    return newOtp;
  },

  verifyOtp(phoneNumber: string, code: string, purpose: string): { success: boolean; error?: string } {
    const data = db.read();
    const codeHash = crypto.createHash("sha256").update(code).digest("hex");

    // Find the latest unconsumed OTP for this phone and purpose
    const matchedOtps = Object.values(data.otps).filter(
      (o) => o.phoneNumber === phoneNumber && o.purpose === purpose && !o.isConsumed
    );

    matchedOtps.sort((a, b) => b.createdAt - a.createdAt);
    const targetOtp = matchedOtps[0];

    if (!targetOtp) {
      return { success: false, error: "No active verification code found. Please request a new OTP." };
    }

    if (Date.now() > targetOtp.expiresAt) {
      targetOtp.isConsumed = true;
      db.write(data);
      return { success: false, error: "Verification code has expired. Please request a new OTP." };
    }

    if (targetOtp.attemptsRemaining <= 0) {
      targetOtp.isConsumed = true;
      db.write(data);
      return { success: false, error: "Maximum verification attempts exceeded. Please request a new OTP." };
    }

    if (targetOtp.codeHash !== codeHash) {
      targetOtp.attemptsRemaining -= 1;
      db.write(data);
      return {
        success: false,
        error: `Incorrect code. ${targetOtp.attemptsRemaining} attempt(s) remaining.`,
      };
    }

    // Success - consume OTP
    targetOtp.isConsumed = true;
    db.write(data);
    return { success: true };
  },

  // === CENSUS SUBMISSION OPERATIONS ===
  saveCensusDraft(userId: string, formData: Partial<CensusFormData>): void {
    const data = db.read();
    data.drafts[userId] = {
      userId,
      data: formData,
      updatedAt: new Date().toISOString(),
    };
    db.write(data);
  },

  getCensusDraft(userId: string): Partial<CensusFormData> | null {
    const data = db.read();
    return data.drafts[userId]?.data || null;
  },

  createCensusSubmission(userId: string, formData: CensusFormData): SubmissionReceipt {
    const data = db.read();
    const id = "sub_" + crypto.randomBytes(8).toString("hex");
    
    // Generate clean civic reference code: e.g. CS-2026-X8B9
    const randomChars = crypto.randomBytes(3).toString("hex").toUpperCase();
    const referenceCode = `CS-2026-${randomChars}`;

    // Cryptographic submission hash of entire payload
    const submissionHash = crypto
      .createHash("sha256")
      .update(JSON.stringify(formData) + id + Date.now())
      .digest("hex");

    const submission: StoredCensusSubmission = {
      id,
      userId,
      referenceCode,
      submissionHash,
      formData,
      submittedAt: new Date().toISOString(),
      status: "SUBMITTED",
    };

    data.submissions[id] = submission;
    // Clear active draft upon successful submission
    delete data.drafts[userId];
    db.write(data);

    return {
      id,
      referenceCode,
      submissionHash,
      timestamp: submission.submittedAt,
      state: formData.dwelling.state,
      district: formData.dwelling.district,
      totalMembers: formData.household.totalMembers,
    };
  },

  getSubmissionByReference(referenceCode: string): StoredCensusSubmission | null {
    const data = db.read();
    for (const sub of Object.values(data.submissions)) {
      if (sub.referenceCode.toUpperCase() === referenceCode.toUpperCase()) {
        return sub;
      }
    }
    return null;
  },

  // === COMMUNITY VOICE OPERATIONS ===
  createCommunityReport(reportData: Omit<CommunityReport, "id" | "createdAt" | "status" | "upvotesCount">): CommunityReport {
    const data = db.read();
    const id = "rep_" + crypto.randomBytes(8).toString("hex");

    const newReport: CommunityReport = {
      ...reportData,
      id,
      status: "OPEN",
      upvotesCount: 1,
      createdAt: new Date().toISOString(),
    };

    data.reports[id] = newReport;
    db.write(data);
    return newReport;
  },

  getCommunityReports(): CommunityReport[] {
    const data = db.read();
    const list = Object.values(data.reports);
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  },

  getPulseMetrics(): PulseMetrics {
    const data = db.read();
    const reports = Object.values(data.reports);

    const counts: Record<ProblemCategory, number> = {
      ROADS: 0,
      WATER: 0,
      SANITATION: 0,
      STREETLIGHTS: 0,
      POWER: 0,
      INFRASTRUCTURE: 0,
    };

    const clusterSet = new Set<string>();

    for (const r of reports) {
      if (counts[r.category] !== undefined) {
        counts[r.category] += 1;
      }
      if (r.aiClusterId) {
        clusterSet.add(r.aiClusterId);
      }
    }

    let topCategory: ProblemCategory | "NONE" = "NONE";
    let maxCount = -1;
    for (const [cat, count] of Object.entries(counts)) {
      if (count > maxCount && count > 0) {
        maxCount = count;
        topCategory = cat as ProblemCategory;
      }
    }

    reports.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return {
      totalReports: reports.length,
      topCategory,
      categoryCounts: counts,
      aggregatedClusters: clusterSet.size,
      recentReports: reports.slice(0, 10),
    };
  },

  // === AUDIT LOGGING ===
  logAuditEvent(eventType: string, actorId?: string, clientIp?: string, metadata?: Record<string, any>): void {
    const data = db.read();
    const ipHash = clientIp ? crypto.createHash("sha256").update(clientIp).digest("hex").slice(0, 16) : "anon";

    const entry: AuditLogEntry = {
      id: "log_" + crypto.randomBytes(8).toString("hex"),
      eventType,
      actorId,
      ipHash,
      metadata,
      createdAt: new Date().toISOString(),
    };

    data.auditLogs.push(entry);
    if (data.auditLogs.length > 500) {
      data.auditLogs = data.auditLogs.slice(-500); // Ring buffer capped at 500 logs
    }
    db.write(data);
  },
};
