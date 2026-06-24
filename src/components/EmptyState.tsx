"use client";

import React from "react";
import { Info, HelpCircle } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="p-8 text-center select-none border border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center min-h-[220px] bg-slate-900/5">
      <div className="h-10 w-10 bg-slate-950 border border-slate-850 rounded-full flex items-center justify-center text-slate-500 mb-3.5">
        <HelpCircle className="h-4.5 w-4.5" />
      </div>
      
      <h3 className="text-xs font-black text-slate-200">{title}</h3>
      <p className="text-[11px] text-slate-450 mt-1 max-w-[280px] leading-relaxed">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 px-3.5 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-[10px] font-bold text-slate-350 hover:text-white rounded-xl transition-all cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
