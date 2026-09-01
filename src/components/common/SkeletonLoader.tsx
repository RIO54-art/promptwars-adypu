import React from "react";

export function SkeletonLoader({ className = "h-6 w-full" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-slate-800/80 rounded-lg ${className}`}
      role="progressbar"
      aria-busy="true"
      aria-label="Loading content..."
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
      <SkeletonLoader className="h-6 w-2/3" />
      <SkeletonLoader className="h-4 w-full" />
      <SkeletonLoader className="h-4 w-5/6" />
      <div className="flex gap-2 pt-2">
        <SkeletonLoader className="h-8 w-24 rounded-full" />
        <SkeletonLoader className="h-8 w-20 rounded-full" />
      </div>
    </div>
  );
}
