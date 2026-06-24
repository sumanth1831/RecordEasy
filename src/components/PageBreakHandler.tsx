"use client";

import React from "react";

interface PageBreakHandlerProps {
  text: string;
  linesPerPage?: number;
}

export function paginateText(text: string, linesPerPage: number = 22): string[] {
  if (!text) return [];
  const lines = text.split("\n");
  const pages: string[] = [];
  
  for (let i = 0; i < lines.length; i += linesPerPage) {
    pages.push(lines.slice(i, i + linesPerPage).join("\n"));
  }
  
  return pages;
}

export function PageBreakHandler({ text, linesPerPage = 22 }: PageBreakHandlerProps) {
  const pages = paginateText(text, linesPerPage);
  
  return (
    <div className="space-y-4">
      {pages.map((pageText, idx) => (
        <div key={idx} className="border border-slate-350/50 rounded-xl p-4 bg-[#fbf9f5] font-sans text-sm text-slate-800 leading-relaxed shadow-sm">
          <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-2 border-b border-slate-200 pb-1">
            Section Page {idx + 1}
          </div>
          <p className="whitespace-pre-wrap">{pageText}</p>
        </div>
      ))}
    </div>
  );
}
