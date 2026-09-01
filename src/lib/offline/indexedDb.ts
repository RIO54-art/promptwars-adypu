import { CensusFormData } from "@/types/census";
import { CommunityReportInput } from "@/lib/validation/reportSchema";

const CENSUS_DRAFT_KEY = "censussaathi_census_draft_v1";
const REPORT_DRAFT_KEY = "censussaathi_report_draft_v1";
const SYNC_QUEUE_KEY = "censussaathi_sync_queue_v1";

export interface QueuedSubmission {
  idempotencyKey: string;
  type: "CENSUS_SUBMISSION" | "COMMUNITY_REPORT";
  payload: any;
  createdAt: number;
  retryCount: number;
}

export async function saveCensusDraftLocal(data: Partial<CensusFormData>): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CENSUS_DRAFT_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn("Local storage draft save failed:", err);
  }
}

export async function getCensusDraftLocal(): Promise<Partial<CensusFormData> | null> {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CENSUS_DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function clearCensusDraftLocal(): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(CENSUS_DRAFT_KEY);
  } catch {}
}

export async function saveReportDraftLocal(data: Partial<CommunityReportInput>): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(REPORT_DRAFT_KEY, JSON.stringify(data));
  } catch {}
}

export async function getReportDraftLocal(): Promise<Partial<CommunityReportInput> | null> {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(REPORT_DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function clearReportDraftLocal(): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(REPORT_DRAFT_KEY);
  } catch {}
}

// === SYNC QUEUE ===
export function getSyncQueue(): QueuedSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(SYNC_QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToSyncQueue(item: Omit<QueuedSubmission, "createdAt" | "retryCount">): void {
  if (typeof window === "undefined") return;
  try {
    const queue = getSyncQueue();
    // Avoid duplicate queueing by idempotency key
    if (!queue.some((q) => q.idempotencyKey === item.idempotencyKey)) {
      queue.push({
        ...item,
        createdAt: Date.now(),
        retryCount: 0,
      });
      localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
    }
  } catch {}
}

export function removeFromSyncQueue(idempotencyKey: string): void {
  if (typeof window === "undefined") return;
  try {
    const queue = getSyncQueue().filter((q) => q.idempotencyKey !== idempotencyKey);
    localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
  } catch {}
}
