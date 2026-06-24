"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Terminal, BookOpen, GraduationCap, Check } from "lucide-react";

export interface WritingMode {
  id: string;
  name: string;
  description: string;
  icon: any; // Lucide icon
}

interface WritingModeCardProps {
  mode: WritingMode;
  isSelected: boolean;
  onSelect: () => void;
}

export function WritingModeCard({ mode, isSelected, onSelect }: WritingModeCardProps) {
  const Icon = mode.icon;

  return (
    <motion.div
      onClick={onSelect}
      whileHover={{ y: -2 }}
      className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex items-start gap-3.5 relative overflow-hidden group ${
        isSelected
          ? "bg-blue-600/10 border-blue-500/80 ring-2 ring-blue-500/25"
          : "bg-slate-900/30 hover:bg-slate-900/50 border-slate-800/80 hover:border-slate-700/80"
      }`}
    >
      <div className={`p-2.5 rounded-xl border shrink-0 transition-colors ${
        isSelected
          ? "bg-blue-500/20 border-blue-500/40 text-blue-400"
          : "bg-slate-950 border-slate-800/80 text-slate-450 group-hover:text-slate-200"
      }`}>
        <Icon className="h-4.5 w-4.5" />
      </div>

      <div className="space-y-1 pr-4 min-w-0">
        <h4 className="font-bold text-xs sm:text-sm text-slate-100 group-hover:text-white transition-colors truncate">
          {mode.name}
        </h4>
        <p className="text-[11px] text-slate-400 leading-normal line-clamp-2">
          {mode.description}
        </p>
      </div>

      {isSelected && (
        <span className="absolute top-3 right-3 text-blue-400">
          <Check className="h-4 w-4" />
        </span>
      )}
    </motion.div>
  );
}
