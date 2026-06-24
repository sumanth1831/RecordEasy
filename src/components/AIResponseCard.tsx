"use client";

import React, { useState } from "react";
import { 
  Sparkles, 
  Copy, 
  Check, 
  RefreshCw, 
  FolderPlus, 
  ChevronDown 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectQuickOption {
  id: string;
  title: string;
}

interface AIResponseCardProps {
  outputText: string;
  onRegenerate: () => void;
  onSendToEditor: (projectId: string | "new") => void;
  projects?: ProjectQuickOption[];
  loading?: boolean;
  isStreaming?: boolean;
}

export function AIResponseCard({
  outputText,
  onRegenerate,
  onSendToEditor,
  projects = [],
  loading = false,
  isStreaming = false,
}: AIResponseCardProps) {
  const [copied, setCopied] = useState(false);
  const [showProjectsList, setShowProjectsList] = useState(false);

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 flex flex-col justify-between h-[450px] shadow-sm relative overflow-hidden">
      
      {/* Top Header controls */}
      <div className="flex justify-between items-center mb-3.5 select-none z-10">
        <span className="text-xs uppercase tracking-wider font-bold text-emerald-450 flex items-center gap-1.5">
          <Sparkles className="h-4 w-4" />
          {isStreaming ? "Streaming response..." : "Humanized AI Output"}
        </span>

        {outputText && (
          <button
            onClick={handleCopy}
            type="button"
            className="p-2 rounded-xl bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Copy output text"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Main output text container */}
      <div className="w-full flex-grow bg-slate-950/40 border border-slate-900 rounded-2xl p-4 text-sm text-slate-300 overflow-y-auto mb-3.5 leading-relaxed font-sans relative">
        <AnimatePresence mode="wait">
          {loading && !isStreaming ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-950/80 backdrop-blur-xs text-slate-400 select-none z-10"
            >
              <RefreshCw className="h-6 w-6 text-blue-500 animate-spin" />
              <span className="text-xs font-semibold">Humanizing script structures...</span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {outputText ? (
          <div className="whitespace-pre-wrap select-text pr-2">
            {outputText}
            {isStreaming && (
              <span className="inline-block w-1.5 h-4 ml-0.5 bg-blue-500 animate-pulse animate-bounce" />
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-650 text-xs text-center p-6 select-none">
            Ready to humanize your raw notes. Configure settings and click convert.
          </div>
        )}
      </div>

      {/* Footer controls */}
      <div className="flex flex-wrap items-center justify-between border-t border-slate-850/80 pt-4 gap-3 z-10">
        
        {/* Regenerate Button */}
        <button
          onClick={onRegenerate}
          disabled={loading || !outputText}
          className="px-4 py-2.5 bg-slate-950 hover:bg-slate-850 border border-slate-850 text-slate-400 hover:text-white disabled:opacity-40 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Regenerate
        </button>

        {/* Send to Editor Selector */}
        <div className="relative">
          <button
            onClick={() => outputText && setShowProjectsList(!showProjectsList)}
            disabled={!outputText || loading}
            className="px-4.5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-40 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-lg shadow-blue-500/10 cursor-pointer transition-all"
          >
            <span>Send to Editor</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>

          {/* Quick Projects Dropdown */}
          <AnimatePresence>
            {showProjectsList && (
              <>
                {/* Backdrop Clicker */}
                <div 
                  className="fixed inset-0 z-20 cursor-default" 
                  onClick={() => setShowProjectsList(false)}
                />
                
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute right-0 bottom-full mb-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-2 z-30 space-y-1"
                >
                  <button
                    onClick={() => {
                      onSendToEditor("new");
                      setShowProjectsList(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 hover:bg-blue-600/10 text-blue-450 hover:text-blue-300 rounded-xl text-left text-xs font-bold transition-all cursor-pointer border border-transparent hover:border-blue-500/15"
                  >
                    <FolderPlus className="h-4 w-4" />
                    Create New Project
                  </button>

                  {projects.length > 0 && (
                    <div className="border-t border-slate-800 my-1 pt-1">
                      <span className="px-3 py-1.5 block text-[9px] uppercase tracking-wider font-bold text-slate-500">
                        Active Notebooks
                      </span>
                      <div className="max-h-[140px] overflow-y-auto space-y-0.5">
                        {projects.map((proj) => (
                          <button
                            key={proj.id}
                            onClick={() => {
                              onSendToEditor(proj.id);
                              setShowProjectsList(false);
                            }}
                            className="w-full px-3 py-2 hover:bg-slate-850 hover:text-white text-slate-350 rounded-xl text-left text-xs font-semibold truncate transition-colors block cursor-pointer"
                          >
                            {proj.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
