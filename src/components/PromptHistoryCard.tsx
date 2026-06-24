"use client";

import React from "react";
import { MessageSquare, Calendar, ChevronRight, Trash2 } from "lucide-react";

export interface AIPromptHistoryItem {
  id: string;
  userId?: string;
  prompt: string;
  output: string;
  writingMode: string;
  provider: string;
  timestamp: string;
}

interface PromptHistoryCardProps {
  item: AIPromptHistoryItem;
  onLoad: (promptText: string) => void;
  onDelete: (id: string) => void;
}

export function PromptHistoryCard({ item, onLoad, onDelete }: PromptHistoryCardProps) {
  return (
    <div className="bg-slate-950/50 hover:bg-slate-950/80 border border-slate-900 hover:border-slate-800 rounded-2xl p-3 flex items-center justify-between gap-3 transition-all group cursor-pointer select-none" onClick={() => onLoad(item.prompt)}>
      
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 mt-0.5 shrink-0">
          <MessageSquare className="h-4 w-4" />
        </div>

        <div className="min-w-0 space-y-0.5">
          <h4 className="font-semibold text-slate-200 group-hover:text-white transition-colors truncate text-xs">
            {item.prompt}
          </h4>
          
          <div className="flex flex-wrap gap-x-2 text-[9px] text-slate-500">
            <span className="capitalize">{item.provider}</span>
            <span>&bull;</span>
            <span>{item.writingMode}</span>
            <span>&bull;</span>
            <span className="flex items-center gap-0.5">
              <Calendar className="h-2.5 w-2.5" />
              {new Date(item.timestamp).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(item.id);
          }}
          className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-600 hover:text-rose-455 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
          title="Delete log"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>

        <ChevronRight className="h-4 w-4 text-slate-650 group-hover:text-slate-400 transition-colors" />
      </div>

    </div>
  );
}
