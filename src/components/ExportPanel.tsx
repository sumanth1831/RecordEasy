"use client";

import React from "react";
import { FileText, Layers, Palette, Type, AlignLeft, ShieldCheck } from "lucide-react";

export interface ExportOptions {
  pageSize: "A4" | "Letter";
  paperType: "ruled" | "plain" | "graph";
  penColor: "blue" | "black";
  writingStyle: string;
  margins: "narrow" | "medium" | "wide";
  quality: "standard" | "high";
}

interface ExportPanelProps {
  options: ExportOptions;
  onChange: (options: ExportOptions) => void;
}

const FONTS = [
  { id: "font-handwriting-architects", name: "Engineering Style" },
  { id: "font-handwriting-indie", name: "Neat Writing" },
  { id: "font-handwriting-shadows", name: "Fast Writing" },
  { id: "font-handwriting-caveat", name: "Cursive Writing" },
];

export function ExportPanel({ options, onChange }: ExportPanelProps) {
  const updateOption = <K extends keyof ExportOptions>(key: K, value: ExportOptions[K]) => {
    onChange({
      ...options,
      [key]: value,
    });
  };

  return (
    <div className="space-y-5 text-slate-200">
      <h3 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-3">
        Document Formatting
      </h3>

      {/* Page Size */}
      <div className="space-y-2">
        <label className="text-xs text-slate-400 font-semibold flex items-center gap-2">
          <FileText className="h-3.5 w-3.5 text-slate-500" />
          Page Size
        </label>
        <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-850">
          {(["A4", "Letter"] as const).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => updateOption("pageSize", size)}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                options.pageSize === size
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Paper Type */}
      <div className="space-y-2">
        <label className="text-xs text-slate-400 font-semibold flex items-center gap-2">
          <Layers className="h-3.5 w-3.5 text-slate-500" />
          Paper Type
        </label>
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-850">
          {(["ruled", "plain", "graph"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => updateOption("paperType", type)}
              className={`py-1.5 rounded-lg text-[10px] font-bold capitalize transition-all ${
                options.paperType === type
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Pen Color */}
      <div className="space-y-2">
        <label className="text-xs text-slate-400 font-semibold flex items-center gap-2">
          <Palette className="h-3.5 w-3.5 text-slate-500" />
          Pen Color
        </label>
        <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-850">
          <button
            type="button"
            onClick={() => updateOption("penColor", "blue")}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              options.penColor === "blue"
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Blue Ink
          </button>
          <button
            type="button"
            onClick={() => updateOption("penColor", "black")}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              options.penColor === "black"
                ? "bg-slate-800 text-white border border-slate-700"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-slate-950 border border-slate-800" />
            Black Ink
          </button>
        </div>
      </div>

      {/* Writing Style */}
      <div className="space-y-2">
        <label className="text-xs text-slate-400 font-semibold flex items-center gap-2">
          <Type className="h-3.5 w-3.5 text-slate-500" />
          Writing Style
        </label>
        <select
          value={options.writingStyle}
          onChange={(e) => updateOption("writingStyle", e.target.value)}
          className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-350 focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          {FONTS.map((font) => (
            <option key={font.id} value={font.id} className="bg-slate-900 text-slate-200">
              {font.name}
            </option>
          ))}
        </select>
      </div>

      {/* Margins */}
      <div className="space-y-2">
        <label className="text-xs text-slate-400 font-semibold flex items-center gap-2">
          <AlignLeft className="h-3.5 w-3.5 text-slate-500" />
          Page Margins
        </label>
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-850">
          {(["narrow", "medium", "wide"] as const).map((margin) => (
            <button
              key={margin}
              type="button"
              onClick={() => updateOption("margins", margin)}
              className={`py-1.5 rounded-lg text-[10px] font-bold capitalize transition-all ${
                options.margins === margin
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {margin}
            </button>
          ))}
        </div>
      </div>

      {/* Quality */}
      <div className="space-y-2">
        <label className="text-xs text-slate-400 font-semibold flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
          Export Quality
        </label>
        <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-850">
          {(["standard", "high"] as const).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => updateOption("quality", q)}
              className={`py-2 px-3 rounded-lg text-xs font-bold capitalize transition-all ${
                options.quality === q
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {q === "high" ? "High Res (300 DPI)" : "Standard (150 DPI)"}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
