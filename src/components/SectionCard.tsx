"use client";

import React from "react";
import { Edit2, Code, FileText, CheckCircle2, RefreshCw } from "lucide-react";
import { DetectedRegion } from "@/lib/services/templateRecognitionService";
import { ConfidenceBadge } from "./ConfidenceBadge";

interface SectionCardProps {
  region: DetectedRegion;
  isActive: boolean;
  onSelect: () => void;
  onUpdateSectionName: (id: string, name: string) => void;
  onUpdateText: (id: string, text: string) => void;
}

export function SectionCard({
  region,
  isActive,
  onSelect,
  onUpdateSectionName,
  onUpdateText,
}: SectionCardProps) {
  const isCode = region.sectionName.toLowerCase() === "program" || region.sectionName.toLowerCase() === "algorithm";

  return (
    <div
      onClick={onSelect}
      className={`p-4 bg-slate-900/25 border rounded-2xl transition-all cursor-pointer flex flex-col gap-3 relative ${
        isActive
          ? "border-blue-500 bg-blue-550/5 ring-1 ring-blue-500/20"
          : "border-slate-900 hover:border-slate-800 hover:bg-slate-900/40"
      }`}
    >
      
      {/* Card Header mapping options */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 select-none">
        <div className="flex items-center gap-2">
          {isCode ? (
            <Code className="h-4.5 w-4.5 text-indigo-400" />
          ) : (
            <FileText className="h-4.5 w-4.5 text-blue-400" />
          )}
          <input
            type="text"
            value={region.sectionName}
            onChange={(e) => onUpdateSectionName(region.id, e.target.value)}
            className="bg-transparent border-b border-transparent hover:border-slate-700 focus:border-blue-500 text-xs font-bold text-white px-0.5 py-0.5 focus:outline-none transition-all w-28"
            onClick={(e) => e.stopPropagation()}
            title="Edit section mapping tag name"
          />
        </div>
        
        <ConfidenceBadge confidence={region.confidence} />
      </div>

      {/* Editor Content Area */}
      <div className="relative">
        <textarea
          value={region.extractedText}
          onChange={(e) => onUpdateText(region.id, e.target.value)}
          onClick={(e) => e.stopPropagation()}
          className={`w-full bg-slate-950/50 border border-slate-900 rounded-xl p-3 text-xs leading-relaxed focus:outline-none focus:border-slate-800 transition-all resize-y select-text ${
            isCode ? "font-mono text-indigo-350" : "font-sans text-slate-350"
          }`}
          rows={isCode ? 6 : 3}
          placeholder="Extracted region text..."
        />
      </div>

    </div>
  );
}
