"use client";

import React from "react";
import { Sparkles, Brain } from "lucide-react";

export type AIProvider = "openai" | "gemini";

interface ProviderSelectorProps {
  selectedProvider: AIProvider;
  onChange: (provider: AIProvider) => void;
}

export function ProviderSelector({ selectedProvider, onChange }: ProviderSelectorProps) {
  return (
    <div className="flex items-center bg-slate-900 border border-slate-850 p-1.5 rounded-2xl gap-1 select-none shrink-0">
      <button
        onClick={() => onChange("gemini")}
        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
          selectedProvider === "gemini"
            ? "bg-gradient-to-r from-blue-600 to-indigo-650 text-white shadow-lg shadow-blue-500/10"
            : "text-slate-400 hover:text-slate-200"
        }`}
      >
        <Sparkles className="h-3.5 w-3.5" />
        Gemini 1.5
      </button>

      <button
        onClick={() => onChange("openai")}
        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
          selectedProvider === "openai"
            ? "bg-slate-800 text-white border border-slate-700"
            : "text-slate-400 hover:text-slate-200"
        }`}
      >
        <Brain className="h-3.5 w-3.5" />
        GPT-4o Mini
      </button>
    </div>
  );
}
