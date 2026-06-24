"use client";

import React from "react";
import { FileDown, Trash2, Calendar, FileText } from "lucide-react";

export interface ExportHistoryItem {
  id: string;
  fileName: string;
  date: string;
  pages: number;
  pageSize: string;
  paperType: string;
}

interface ExportHistoryCardProps {
  item: ExportHistoryItem;
  onDownload: (item: ExportHistoryItem) => void;
  onDelete: (id: string) => void;
}

export function ExportHistoryCard({ item, onDownload, onDelete }: ExportHistoryCardProps) {
  return (
    <div className="bg-slate-950/50 hover:bg-slate-950/80 border border-slate-900 hover:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all group">
      
      {/* File Details */}
      <div className="flex items-start gap-3 min-w-0">
        <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
          <FileText className="h-5 w-5" />
        </div>
        <div className="space-y-1 min-w-0">
          <h4 className="font-semibold text-slate-200 group-hover:text-white transition-colors truncate text-sm">
            {item.fileName}
          </h4>
          
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(item.date).toLocaleDateString()}
            </span>
            <span>&bull;</span>
            <span>{item.pages} pages ({item.pageSize})</span>
            <span>&bull;</span>
            <span className="capitalize">{item.paperType} Style</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2 shrink-0">
        {/* Re-download */}
        <button
          onClick={() => onDownload(item)}
          className="p-2 rounded-xl bg-slate-905 border border-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          title="Download PDF"
        >
          <FileDown className="h-4 w-4" />
          <span>Download</span>
        </button>

        {/* Delete */}
        <button
          onClick={() => onDelete(item.id)}
          className="p-2 rounded-xl bg-slate-950 hover:bg-rose-500/10 border border-slate-900 hover:border-rose-500/20 text-slate-600 hover:text-rose-450 transition-colors cursor-pointer"
          title="Delete export record"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

    </div>
  );
}
