"use client";

import React from "react";
import { 
  Palette, 
  Type, 
  Layers, 
  AlignLeft, 
  AlignRight, 
  Maximize2, 
  Minimize2,
  ZoomIn, 
  Eye, 
  Sparkles,
  Sun,
  Moon,
  AlignJustify
} from "lucide-react";

export interface NotebookToolbarProps {
  pageType: "ruled" | "plain" | "graph";
  setPageType: (type: "ruled" | "plain" | "graph") => void;
  hasLeftMargin: boolean;
  setHasLeftMargin: (val: boolean) => void;
  hasRightMargin: boolean;
  setHasRightMargin: (val: boolean) => void;
  penColor: "blue" | "black";
  setPenColor: (color: "blue" | "black") => void;
  writingSpacing: "compact" | "medium" | "wide";
  setWritingSpacing: (spacing: "compact" | "medium" | "wide") => void;
  writingStyle: string;
  setWritingStyle: (style: string) => void;
  zoom: number;
  setZoom: (zoom: number) => void;
  isFullscreen: boolean;
  setIsFullscreen: (val: boolean) => void;
  isPreviewMode: boolean;
  setIsPreviewMode: (val: boolean) => void;
  isDarkModeSimulated: boolean;
  setIsDarkModeSimulated: (val: boolean) => void;
}

const FONTS = [
  { id: "font-handwriting-architects", name: "Engineering Style" },
  { id: "font-handwriting-indie", name: "Neat Style" },
  { id: "font-handwriting-shadows", name: "Fast Writing" },
  { id: "font-handwriting-caveat", name: "Cursive Writing" },
];

export function NotebookToolbar({
  pageType,
  setPageType,
  hasLeftMargin,
  setHasLeftMargin,
  hasRightMargin,
  setHasRightMargin,
  penColor,
  setPenColor,
  writingSpacing,
  setWritingSpacing,
  writingStyle,
  setWritingStyle,
  zoom,
  setZoom,
  isFullscreen,
  setIsFullscreen,
  isPreviewMode,
  setIsPreviewMode,
  isDarkModeSimulated,
  setIsDarkModeSimulated,
}: NotebookToolbarProps) {
  return (
    <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-4 sm:p-5 flex flex-col gap-4 shadow-xl text-slate-100 select-none">
      {/* Upper toolbar controls */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        
        {/* Style Selection & Ink */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Pen Color */}
          <div className="flex items-center bg-slate-850 p-1.5 rounded-2xl border border-slate-800/80 gap-1.5">
            <button
              onClick={() => setPenColor("blue")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                penColor === "blue"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 border border-blue-400" />
              Blue Ink
            </button>
            <button
              onClick={() => setPenColor("black")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                penColor === "black"
                  ? "bg-slate-800 text-white border border-slate-700"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-750" />
              Black Ink
            </button>
          </div>

          {/* Handwriting Style Select */}
          <div className="relative flex items-center bg-slate-850 p-1.5 rounded-2xl border border-slate-800/80 gap-1">
            <Type className="h-3.5 w-3.5 text-slate-500 ml-2" />
            <select
              value={writingStyle}
              onChange={(e) => setWritingStyle(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none pr-3 pl-1.5 py-1 cursor-pointer"
            >
              {FONTS.map((f) => (
                <option key={f.id} value={f.id} className="bg-slate-900 text-slate-200">
                  {f.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action icons & simulator states */}
        <div className="flex items-center gap-2">
          {/* Zoom Selector */}
          <div className="flex items-center bg-slate-850 p-1 rounded-2xl border border-slate-800/80 text-xs font-semibold">
            <button
              onClick={() => setZoom(0.5)}
              className={`px-2.5 py-1 rounded-xl transition-all ${
                zoom === 0.5 ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              50%
            </button>
            <button
              onClick={() => setZoom(1.0)}
              className={`px-2.5 py-1 rounded-xl transition-all ${
                zoom === 1.0 ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              100%
            </button>
            <button
              onClick={() => setZoom(1.5)}
              className={`px-2.5 py-1 rounded-xl transition-all ${
                zoom === 1.5 ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              150%
            </button>
          </div>

          {/* Simulated Dark Mode Toggler */}
          <button
            onClick={() => setIsDarkModeSimulated(!isDarkModeSimulated)}
            className={`p-2 rounded-xl border transition-colors ${
              isDarkModeSimulated
                ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                : "bg-slate-850 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white"
            }`}
            title="Simulate Page Dark Mode"
          >
            {isDarkModeSimulated ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          {/* Preview Toggle */}
          <button
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className={`p-2 rounded-xl border transition-colors ${
              isPreviewMode
                ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                : "bg-slate-850 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white"
            }`}
            title="Toggle Clean Preview Mode"
          >
            <Eye className="h-4.5 w-4.5" />
          </button>

          {/* Full Screen Preview */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className={`p-2 rounded-xl border bg-slate-850 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors`}
            title="Toggle Full Screen View"
          >
            {isFullscreen ? <Minimize2 className="h-4.5 w-4.5" /> : <Maximize2 className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Lower toolbar settings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-3 border-t border-slate-800/80">
        
        {/* Paper type */}
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-slate-500 shrink-0" />
          <span className="text-xs text-slate-400 mr-1.5 shrink-0">Paper Style:</span>
          <div className="flex bg-slate-850 p-1 rounded-xl border border-slate-800/80 w-full">
            {(["ruled", "plain", "graph"] as const).map((style) => (
              <button
                key={style}
                onClick={() => setPageType(style)}
                className={`flex-1 py-1 px-2.5 rounded-lg text-[10px] font-bold capitalize transition-all ${
                  pageType === style
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Spacing selector */}
        <div className="flex items-center gap-2">
          <AlignJustify className="h-4 w-4 text-slate-500 shrink-0" />
          <span className="text-xs text-slate-400 mr-1.5 shrink-0">Line Spacing:</span>
          <div className="flex bg-slate-850 p-1 rounded-xl border border-slate-800/80 w-full">
            {(["compact", "medium", "wide"] as const).map((spacing) => (
              <button
                key={spacing}
                onClick={() => setWritingSpacing(spacing)}
                className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-bold capitalize transition-all ${
                  writingSpacing === spacing
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {spacing}
              </button>
            ))}
          </div>
        </div>

        {/* Margins togglers */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <AlignLeft className="h-4 w-4 text-slate-500 shrink-0" />
            <span className="text-xs text-slate-400 shrink-0">Margins:</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setHasLeftMargin(!hasLeftMargin)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-colors ${
                hasLeftMargin
                  ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                  : "bg-slate-850 border-slate-800 text-slate-500 hover:text-slate-400"
              }`}
            >
              Left Margin
            </button>
            <button
              onClick={() => setHasRightMargin(!hasRightMargin)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-colors ${
                hasRightMargin
                  ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                  : "bg-slate-850 border-slate-800 text-slate-500 hover:text-slate-400"
              }`}
            >
              Right Margin
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
