"use client";

import React from "react";
import { Clock, Eye, Trash2 } from "lucide-react";

export interface DiagramHistoryItem {
  id: string;
  prompt: string;
  type: string;
  code: string;
  timestamp: string;
}

interface DiagramHistoryCardProps {
  item: DiagramHistoryItem;
  onLoad: (item: DiagramHistoryItem) => void;
  onDelete: (id: string) => void;
}

export function DiagramHistoryCard({
  item,
  onLoad,
  onDelete,
}: DiagramHistoryCardProps) {
  return (
    <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-2xl flex items-start justify-between gap-3 group hover:border-slate-850 hover:bg-slate-900/30 transition-all">
      <div className="min-w-0 flex-1 space-y-1.5 cursor-pointer" onClick={() => onLoad(item)}>
        <p className="text-xs font-semibold text-slate-350 truncate">
          "{item.prompt}"
        </p>
        <div className="flex items-center gap-3 text-[10px] text-slate-550 font-bold uppercase tracking-wider">
          <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-900">
            {item.type}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {new Date(item.timestamp).toLocaleDateString()}
          </span>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(item.id);
        }}
        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-rose-500/10 text-slate-500 hover:text-rose-455 rounded-lg transition-all cursor-pointer"
        title="Delete history entry"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
