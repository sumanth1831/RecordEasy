"use client";

import React from "react";

interface ConfidenceBadgeProps {
  confidence: number;
}

export function ConfidenceBadge({ confidence }: ConfidenceBadgeProps) {
  const percentage = Math.round(confidence * 100);
  
  let colorClasses = "bg-rose-500/10 text-rose-400 border-rose-500/20";
  let label = "Low";

  if (confidence >= 0.9) {
    colorClasses = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    label = "High Confidence";
  } else if (confidence >= 0.8) {
    colorClasses = "bg-amber-500/10 text-amber-400 border-amber-500/20";
    label = "Medium Confidence";
  }

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${colorClasses} select-none`}>
      {percentage}% ({label})
    </span>
  );
}
