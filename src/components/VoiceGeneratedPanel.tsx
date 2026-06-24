"use client";

import React, { useState } from "react";
import { Copy, FileDown, Check, RefreshCw, Send, Clipboard } from "lucide-react";
import { VoiceGenerationResult } from "@/lib/services/transcriptionService";

interface VoiceGeneratedPanelProps {
  generation: VoiceGenerationResult | null;
  loading: boolean;
  onRegenerate: () => void;
  onSendToEditor: (projectId: string | "new") => void;
  projects: { id: string; title: string }[];
}

type TabType = "introduction" | "theory" | "advantages" | "applications" | "conclusion";

export function VoiceGeneratedPanel({
  generation,
  loading,
  onRegenerate,
  onSendToEditor,
  projects,
}: VoiceGeneratedPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>("introduction");
  const [copied, setCopied] = useState(false);
  const [showProjectSelect, setShowProjectSelect] = useState(false);

  const tabs: { id: TabType; label: string }[] = [
    { id: "introduction", label: "Introduction" },
    { id: "theory", label: "Theory" },
    { id: "advantages", label: "Advantages" },
    { id: "applications", label: "Applications" },
    { id: "conclusion", label: "Conclusion" },
  ];

  const getActiveContent = () => {
    if (!generation) return "";
    return generation[activeTab] || "";
  };

  const handleCopy = async () => {
    const text = getActiveContent();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 flex flex-col h-[540px] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 select-none">
        <span className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
          <Clipboard className="h-4 w-4 text-indigo-400" />
          Generated Assignment Sections
        </span>

        {generation && !loading && (
          <div className="flex items-center gap-2">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="p-2 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Copy current tab text"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-450" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>

            {/* Regenerate Button */}
            <button
              onClick={onRegenerate}
              className="p-2 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Re-process assignment content"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Regenerate
            </button>

            {/* Send to Project Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProjectSelect(!showProjectSelect)}
                className="p-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-md shadow-blue-500/10"
              >
                <Send className="h-3.5 w-3.5" />
                Send to Editor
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

      {/* Tabs list */}
      <div className="flex border-b border-slate-900 pb-1 mb-4 overflow-x-auto gap-1 select-none scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            disabled={!generation || loading}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer border shrink-0 ${
              activeTab === tab.id
                ? "bg-indigo-600/10 border-indigo-500/20 text-indigo-400 font-extrabold"
                : "border-transparent text-slate-450 hover:text-slate-300 hover:bg-slate-900/40"
            } ${(!generation || loading) && "opacity-40 cursor-not-allowed"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content panel */}
      <div className="flex-grow bg-slate-950/40 border border-slate-900 rounded-2xl p-5 text-sm text-slate-350 overflow-y-auto leading-relaxed relative font-sans">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-500 select-none">
            <RefreshCw className="h-7 w-7 animate-spin text-blue-450" />
            <span className="text-xs">Generating assignment structure...</span>
          </div>
        ) : generation ? (
          <div className="whitespace-pre-line select-text font-medium text-slate-300">
            {getActiveContent()}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-650 text-xs text-center p-8 select-none gap-2">
            <FileDown className="h-8 w-8 text-slate-700" />
            <span>Generate speech transcription first to build section blocks.</span>
          </div>
        )}
      </div>
    </div>
  );
}
