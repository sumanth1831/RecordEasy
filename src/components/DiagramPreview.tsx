"use client";

import React from "react";
import { Eye, FileImage } from "lucide-react";

interface DiagramPreviewProps {
  code: string;
  loading: boolean;
}

export function DiagramPreview({ code, loading }: DiagramPreviewProps) {
  if (loading) {
    return (
      <div className="h-[520px] rounded-3xl border border-slate-900 bg-slate-900/10 flex flex-col items-center justify-center text-slate-500 text-xs p-8 text-center select-none gap-2">
        <div className="h-6 w-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <span>Compiling graph configurations...</span>
      </div>
    );
  }

  if (!code) {
    return (
      <div className="h-[520px] rounded-3xl border border-slate-900 bg-slate-900/10 flex flex-col items-center justify-center text-slate-650 text-xs p-8 text-center select-none gap-2">
        <Eye className="h-8 w-8 text-slate-800" />
        <span>Generated diagrams will render visually here.</span>
      </div>
    );
  }

  // Visual simulation block
  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 flex flex-col h-[520px] justify-between relative shadow-sm select-none">
      
      <div className="flex justify-between items-center pb-3 border-b border-slate-900/60">
        <span className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
          <FileImage className="h-4 w-4 text-indigo-400" />
          Interactive Graph Canvas
        </span>
      </div>

      <div className="flex-grow my-4 rounded-2xl border border-slate-900 bg-slate-950 p-6 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Render a mock visual node flowchart layout using absolute CSS shapes */}
        <div className="space-y-8 flex flex-col items-center relative z-10 w-full max-w-sm">
          <div className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl border border-blue-500/20 text-xs font-bold text-white shadow-lg text-center truncate max-w-full">
            Start Processing
          </div>
          
          <div className="h-8 w-0.5 bg-slate-850 relative">
            <div className="absolute bottom-0 -left-1 border-t-4 border-t-slate-800 border-l-4 border-l-transparent border-r-4 border-r-transparent" />
          </div>

          <div className="px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-[11px] font-mono text-indigo-300 shadow-md text-center max-w-full">
            <span className="block font-bold text-slate-400 uppercase tracking-wider text-[9px] mb-1">State Definition</span>
            {code.split("\n")[0] || "graph TD"}
          </div>

          <div className="h-8 w-0.5 bg-slate-850 relative">
            <div className="absolute bottom-0 -left-1 border-t-4 border-t-slate-800 border-l-4 border-l-transparent border-r-4 border-r-transparent" />
          </div>

          <div className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl border border-indigo-500/20 text-xs font-bold text-white shadow-lg text-center truncate max-w-full">
            Completed Graph
          </div>
        </div>

        {/* Ambient background styling */}
        <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-blue-500/5 filter blur-3xl" />
        <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-indigo-500/5 filter blur-3xl" />
      </div>

    </div>
  );
}
