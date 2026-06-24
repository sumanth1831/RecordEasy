"use client";

import React from "react";
import { Terminal, Copy, Send, Check } from "lucide-react";

interface DiagramCanvasProps {
  code: string;
  onChangeCode: (c: string) => void;
  onSendToEditor: (projectId: string | "new") => void;
  projects: { id: string; title: string }[];
}

export function DiagramCanvas({
  code,
  onChangeCode,
  onSendToEditor,
  projects,
}: DiagramCanvasProps) {
  const [copied, setCopied] = React.useState(false);
  const [showProjectSelect, setShowProjectSelect] = React.useState(false);

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 flex flex-col h-[520px] justify-between shadow-sm relative">
      
      {/* Editor Header controls */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-900 select-none">
        <span className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
          <Terminal className="h-4 w-4 text-blue-450" />
          Mermaid Definition
        </span>

        {code && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="p-1.5 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white rounded-lg transition-all text-xs font-semibold cursor-pointer flex items-center gap-1"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-450" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>

            <div className="relative">
              <button
                onClick={() => setShowProjectSelect(!showProjectSelect)}
                className="p-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg transition-all text-xs font-bold cursor-pointer flex items-center gap-1.5"
              >
                <Send className="h-3.5 w-3.5" />
                Insert Notebook
              </button>

              {showProjectSelect && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-950 border border-slate-850 rounded-2xl p-2.5 shadow-2xl z-20 space-y-1.5 text-left">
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

      {/* Editor Body */}
      <div className="flex-grow my-4">
        <textarea
          value={code}
          onChange={(e) => onChangeCode(e.target.value)}
          className="w-full h-full bg-slate-950/50 border border-slate-900 rounded-2xl p-4 text-xs font-mono text-indigo-300 focus:outline-none focus:border-slate-850 resize-none leading-relaxed select-text"
          placeholder="graph TD..."
        />
      </div>

    </div>
  );
}
