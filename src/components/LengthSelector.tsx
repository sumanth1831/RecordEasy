"use client";

import React from "react";
import { AlignLeft } from "lucide-react";

export type WritingLength = "short" | "medium" | "long";

interface LengthSelectorProps {
  selectedLength: WritingLength;
  onChange: (length: WritingLength) => void;
}

const LENGTHS: { id: WritingLength; label: string }[] = [
  { id: "short", label: "Short" },
  { id: "medium", label: "Medium" },
  { id: "long", label: "Long" },
];

export function LengthSelector({ selectedLength, onChange }: LengthSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-xs text-slate-400 font-semibold flex items-center gap-2 select-none">
        <AlignLeft className="h-3.5 w-3.5 text-slate-500" />
        Length Control
      </label>
      <div className="grid grid-cols-3 gap-1 p-1 bg-slate-950 border border-slate-850 rounded-2xl w-full max-w-xs">
        {LENGTHS.map((len) => (
          <button
            key={len.id}
            type="button"
            onClick={() => onChange(len.id)}
            className={`py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
              selectedLength === len.id
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {len.label}
          </button>
        ))}
      </div>
    </div>
  );
}
