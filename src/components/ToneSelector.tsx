"use client";

import React from "react";
import { MessageSquare } from "lucide-react";

export type WritingTone = "formal" | "professional" | "technical" | "simple" | "friendly";

interface ToneSelectorProps {
  selectedTone: WritingTone;
  onChange: (tone: WritingTone) => void;
}

const TONES: { id: WritingTone; label: string }[] = [
  { id: "formal", label: "Formal" },
  { id: "professional", label: "Professional" },
  { id: "technical", label: "Technical" },
  { id: "simple", label: "Simple" },
  { id: "friendly", label: "Friendly" },
];

export function ToneSelector({ selectedTone, onChange }: ToneSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-xs text-slate-400 font-semibold flex items-center gap-2 select-none">
        <MessageSquare className="h-3.5 w-3.5 text-slate-500" />
        Tone Control
      </label>
      <div className="flex flex-wrap gap-2 p-1 bg-slate-950 border border-slate-850 rounded-2xl">
        {TONES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
              selectedTone === t.id
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
