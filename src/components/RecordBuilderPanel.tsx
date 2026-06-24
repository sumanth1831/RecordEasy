"use client";

import React, { useState } from "react";
import { Sparkles, Send, Eye, FileDown, Layers, CheckCircle2 } from "lucide-react";
import { DetectedRegion } from "@/lib/services/templateRecognitionService";
import { SectionCard } from "./SectionCard";

interface RecordBuilderPanelProps {
  regions: DetectedRegion[];
  activeRegionId: string | null;
  onSelectRegion: (id: string) => void;
  onUpdateSectionName: (id: string, name: string) => void;
  onUpdateText: (id: string, text: string) => void;
  onSendToEditor: (projectId: string | "new") => void;
  projects: { id: string; title: string }[];
  onAutoFill: () => void;
  loading: boolean;
}

export function RecordBuilderPanel({
  regions,
  activeRegionId,
  onSelectRegion,
  onUpdateSectionName,
  onUpdateText,
  onSendToEditor,
  projects,
  onAutoFill,
  loading,
}: RecordBuilderPanelProps) {
  const [showProjectSelect, setShowProjectSelect] = useState(false);

  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 flex flex-col h-[520px] shadow-sm justify-between">
      
      {/* Panel header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 select-none">
        <span className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
          <Layers className="h-4 w-4 text-blue-400" />
          Parsed Template Records ({regions.length})
        </span>

        {regions.length > 0 && (
          <div className="flex items-center gap-2">
            
            {/* Auto Fill Enhancer */}
            <button
              onClick={onAutoFill}
              disabled={loading}
              className="p-2 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-350 hover:text-white rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
              title="Enhance raw OCR captures"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              Auto Fill
            </button>

            {/* Target project selector dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProjectSelect(!showProjectSelect)}
                className="p-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-md shadow-blue-500/10"
              >
                <Send className="h-3.5 w-3.5" />
                Export Project
              </button>

              {showProjectSelect && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-950 border border-slate-850 rounded-2xl p-2.5 shadow-2xl z-20 space-y-1.5">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block px-2.5 pt-1">
                    Select Target Project
                  </span>
                  
                  <button
                    onClick={() => {
                      onSendToEditor("new");
                      setShowProjectSelect(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs hover:bg-blue-600/10 hover:text-blue-400 text-slate-350 transition-all font-semibold block"
                  >
                    + Create New Project
                  </button>

                  {projects.length > 0 && (
                    <div className="border-t border-slate-900 my-1 pt-1 space-y-1">
                      {projects.map((proj) => (
                        <button
                          key={proj.id}
                          onClick={() => {
                            onSendToEditor(proj.id);
                            setShowProjectSelect(false);
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs hover:bg-slate-900 hover:text-white text-slate-400 truncate transition-all block"
                        >
                          {proj.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        )}
      </div>

      {/* Main cards lists */}
      <div className="flex-grow overflow-y-auto space-y-3 pr-1">
        {regions.length > 0 ? (
          regions.map((region) => (
            <SectionCard
              key={region.id}
              region={region}
              isActive={region.id === activeRegionId}
              onSelect={() => onSelectRegion(region.id)}
              onUpdateSectionName={onUpdateSectionName}
              onUpdateText={onUpdateText}
            />
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-650 text-xs text-center p-8 select-none gap-2">
            <FileDown className="h-8 w-8 text-slate-800 animate-bounce" />
            <span>Select reference file to analyze layout segmentation.</span>
          </div>
        )}
      </div>

    </div>
  );
}
