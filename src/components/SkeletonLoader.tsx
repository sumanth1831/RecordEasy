"use client";

import React from "react";

interface SkeletonLoaderProps {
  type?: "card" | "list" | "canvas";
}

export function SkeletonLoader({ type = "card" }: SkeletonLoaderProps) {
  if (type === "list") {
    return (
      <div className="space-y-3.5 select-none animate-pulse w-full">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-14 bg-slate-900/20 border border-slate-900 rounded-2xl flex items-center justify-between px-4">
            <div className="space-y-2 flex-1">
              <div className="h-3 w-1/3 bg-slate-800 rounded" />
              <div className="h-2 w-1/5 bg-slate-850 rounded" />
            </div>
            <div className="h-7 w-7 rounded bg-slate-850" />
          </div>
        ))}
      </div>
    );
  }

  if (type === "canvas") {
    return (
      <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 h-[520px] flex flex-col justify-between select-none animate-pulse">
        <div className="h-4 w-1/4 bg-slate-850 rounded" />
        <div className="flex-grow my-4 bg-slate-950/40 border border-slate-900 rounded-2xl p-4 flex flex-col gap-3">
          <div className="h-3.5 w-1/2 bg-slate-850 rounded" />
          <div className="h-3.5 w-full bg-slate-850 rounded" />
          <div className="h-3.5 w-3/4 bg-slate-850 rounded" />
        </div>
        <div className="h-8 w-1/3 bg-slate-850 rounded" />
      </div>
    );
  }

  // Card Skeleton Fallback
  return (
    <div className="bg-slate-900/30 border border-slate-900 rounded-3xl p-5 space-y-4 select-none animate-pulse w-full">
      <div className="flex justify-between items-center">
        <div className="h-3.5 w-1/3 bg-slate-850 rounded" />
        <div className="h-5 w-10 bg-slate-850 rounded" />
      </div>
      <div className="space-y-2">
        <div className="h-2.5 bg-slate-850 rounded w-full" />
        <div className="h-2.5 bg-slate-850 rounded w-5/6" />
        <div className="h-2.5 bg-slate-850 rounded w-2/3" />
      </div>
    </div>
  );
}
