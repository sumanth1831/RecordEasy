"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { DetectedRegion } from "@/lib/services/templateRecognitionService";

interface TemplatePreviewProps {
  pages: { pageNumber: number; imageUrl: string }[];
  regions: DetectedRegion[];
  activeRegionId: string | null;
  onSelectRegion: (id: string) => void;
}

export function TemplatePreview({
  pages,
  regions,
  activeRegionId,
  onSelectRegion,
}: TemplatePreviewProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  if (pages.length === 0) {
    return (
      <div className="h-[520px] rounded-3xl border border-slate-900 bg-slate-900/10 flex flex-col items-center justify-center text-slate-650 text-xs p-8 text-center select-none gap-2">
        <Eye className="h-8 w-8 text-slate-800" />
        <span>Uploader templates will render page boundaries here.</span>
      </div>
    );
  }

  const activePage = pages[currentPageIndex];
  const pageRegions = regions.filter((r) => r.pageNumber === activePage.pageNumber);

  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-5 flex flex-col h-[520px] justify-between relative shadow-sm select-none">
      
      {/* Header controls */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-900/60">
        <span className="text-xs uppercase tracking-wider font-bold text-slate-500">
          Visual Segment Overlay
        </span>
        <div className="flex items-center gap-2">
          <button
            disabled={currentPageIndex === 0}
            onClick={() => setCurrentPageIndex((prev) => prev - 1)}
            className="p-1.5 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-[11px] font-bold text-slate-350 tracking-wider">
            Page {activePage.pageNumber} / {pages.length}
          </span>
          <button
            disabled={currentPageIndex === pages.length - 1}
            onClick={() => setCurrentPageIndex((prev) => prev + 1)}
            className="p-1.5 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Renders image with overlay boxes */}
      <div className="flex-grow my-4 relative rounded-2xl overflow-hidden border border-slate-900 bg-slate-950 flex items-center justify-center">
        <img
          src={activePage.imageUrl}
          alt={`Template Page ${activePage.pageNumber}`}
          className="max-h-full max-w-full object-contain opacity-50 select-none"
          draggable={false}
        />

        {pageRegions.map((region) => {
          const isActive = region.id === activeRegionId;
          return (
            <button
              key={region.id}
              onClick={() => onSelectRegion(region.id)}
              className={`absolute border-2 rounded transition-all cursor-pointer flex flex-col justify-start items-start p-1.5 text-[9px] font-extrabold select-none ${
                isActive
                  ? "border-blue-500 bg-blue-500/20 text-white z-10"
                  : "border-indigo-650 bg-indigo-500/5 text-indigo-400 hover:border-indigo-400 hover:bg-indigo-500/10"
              }`}
              style={{
                left: `${region.x}%`,
                top: `${region.y}%`,
                width: `${region.width}%`,
                height: `${region.height}%`,
              }}
            >
              <span className="bg-slate-950/80 px-1 py-0.5 rounded border border-slate-850 truncate max-w-full">
                {region.sectionName}
              </span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
