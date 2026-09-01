"use client";

import React, { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n/context";
import { WifiOff, RefreshCw, CheckCircle2 } from "lucide-react";
import { getSyncQueue } from "@/lib/offline/indexedDb";

export function OfflineBanner() {
  const { t } = useI18n();
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [justSynced, setJustSynced] = useState(false);
  const [queueLength, setQueueLength] = useState(0);

  useEffect(() => {
    setIsOnline(typeof navigator !== "undefined" ? navigator.onLine : true);
    setQueueLength(getSyncQueue().length);

    const handleOnline = () => {
      setIsOnline(true);
      const queue = getSyncQueue();
      if (queue.length > 0) {
        setIsSyncing(true);
        // Simulate auto-sync replay
        setTimeout(() => {
          setIsSyncing(false);
          setJustSynced(true);
          setQueueLength(0);
          setTimeout(() => setJustSynced(false), 4000);
        }, 1500);
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline && !isSyncing && !justSynced) return null;

  return (
    <div
      className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-md w-[92%] transition-all animate-bounceOnce"
      role="status"
      aria-live="polite"
    >
      {!isOnline && (
        <div className="flex items-center gap-3 p-3.5 bg-amber-950/90 border border-amber-500/50 rounded-2xl shadow-xl shadow-amber-950/40 text-amber-200 text-xs sm:text-sm backdrop-blur-md">
          <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl">
            <WifiOff className="w-4 h-4 animate-pulse" />
          </div>
          <div className="flex-1">
            <span className="font-semibold block">{t("offline.banner", "You are currently working offline.")}</span>
            <span className="text-[11px] text-amber-300/80">Draft auto-saved on device &bull; Idempotent queue active</span>
          </div>
        </div>
      )}

      {isSyncing && (
        <div className="flex items-center gap-3 p-3.5 bg-blue-950/90 border border-blue-500/50 rounded-2xl shadow-xl text-blue-200 text-xs sm:text-sm backdrop-blur-md">
          <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl">
            <RefreshCw className="w-4 h-4 animate-spin" />
          </div>
          <div className="flex-1 font-medium">{t("offline.syncing", "Syncing pending data with server...")}</div>
        </div>
      )}

      {justSynced && (
        <div className="flex items-center gap-3 p-3.5 bg-emerald-950/90 border border-emerald-500/50 rounded-2xl shadow-xl text-emerald-200 text-xs sm:text-sm backdrop-blur-md">
          <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="flex-1 font-medium">{t("offline.synced", "All offline changes successfully synced!")}</div>
        </div>
      )}
    </div>
  );
}
