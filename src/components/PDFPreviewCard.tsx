"use client";

import React from "react";
import { ExportOptions } from "./ExportPanel";

interface PDFPreviewCardProps {
  pageNumber: number;
  options: ExportOptions;
  title: string;
}

export function PDFPreviewCard({ pageNumber, options, title }: PDFPreviewCardProps) {
  const getInkClass = () => {
    return options.penColor === "blue" ? "text-blue-700 border-blue-200/50" : "text-slate-900 border-slate-200";
  };

  const getBgClass = () => {
    switch (options.paperType) {
      case "graph":
        return "bg-[linear-gradient(rgba(37,99,235,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.04)_1px,transparent_1px)] bg-[size:8px_8px]";
      case "plain":
        return "";
      case "ruled":
      default:
        return "bg-[linear-gradient(rgba(37,99,235,0.05)_1px,transparent_1px)] bg-[size:100%_12px]";
    }
  };

  const getMarginClass = () => {
    switch (options.margins) {
      case "narrow":
        return "pl-3 pr-2";
      case "wide":
        return "pl-7 pr-6";
      case "medium":
      default:
        return "pl-5 pr-4";
    }
  };

  return (
    <div className="flex flex-col items-center gap-2 select-none shrink-0">
      {/* Thumbnail canvas */}
      <div 
        className={`w-36 h-48 bg-[#fbf9f5] border border-slate-300 rounded-lg relative overflow-hidden shadow-md flex flex-col p-3 text-[5px] text-left leading-[6px] ${options.writingStyle} ${getInkClass()} ${getBgClass()}`}
      >
        {/* Margin rules */}
        {options.paperType !== "plain" && (
          <div className="absolute top-0 bottom-0 left-4 w-[0.5px] bg-red-400/40 h-full pointer-events-none" />
        )}

        <div className={`w-full flex-grow space-y-2.5 ${getMarginClass()} pt-1`}>
          {/* Mock Document Header */}
          <div className="border-b-[0.5px] border-dashed pb-1 opacity-70">
            <span className="font-bold block uppercase truncate max-w-[80px]">
              {title || "Untitled Assignment"}
            </span>
            <div className="flex justify-between text-[3px] opacity-60">
              <span>Page {pageNumber}</span>
              <span>DPI: {options.quality === "high" ? "300" : "150"}</span>
            </div>
          </div>

          {/* Dummy Lines */}
          <div className="space-y-1.5 opacity-80">
            <span className="font-bold underline text-[6px]">Heading Section {pageNumber}</span>
            <p className="line-clamp-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam elementum sodales risus, at scelerisque lorem. Sed vulputate risus eu urna eleifend efficitur.
            </p>
            <div className="p-1 border-[0.5px] border-slate-300/40 rounded bg-slate-500/5 font-mono text-[4px] leading-[5px] truncate">
              {`# Sample function export\ndef main_run():\n    return True`}
            </div>
            <p className="line-clamp-2">
              Donec tincidunt dictum ligula, sit amet pulvinar leo posuere ac.
            </p>
          </div>
        </div>

        {/* Ring Binding Indicator */}
        <div className="absolute left-1 top-0 bottom-0 flex flex-col justify-around py-2 w-1 opacity-40">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-1 w-1 rounded-full bg-slate-400" />
          ))}
        </div>
      </div>

      <span className="text-[10px] font-bold text-slate-400">
        Page {pageNumber}
      </span>
    </div>
  );
}
