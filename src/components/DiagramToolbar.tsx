"use client";

import React from "react";
import { GitCommit, GitBranch, GitMerge, Settings, Layers, Workflow, Network, HardDrive, Cpu, Compass } from "lucide-react";

export type DiagramType = "flowchart" | "erd" | "dfd" | "network" | "block" | "uml";

interface DiagramToolbarProps {
  selectedType: DiagramType;
  onChangeType: (type: DiagramType) => void;
  prompt: string;
  onChangePrompt: (p: string) => void;
  onGenerate: () => void;
  loading: boolean;
}

export function DiagramToolbar({
  selectedType,
  onChangeType,
  prompt,
  onChangePrompt,
  onGenerate,
  loading,
}: DiagramToolbarProps) {
  const tools: { id: DiagramType; label: string; icon: any }[] = [
    { id: "flowchart", label: "Flowchart", icon: GitCommit },
    { id: "erd", label: "ER Diagram", icon: Layers },
    { id: "dfd", label: "DFD", icon: Compass },
    { id: "network", label: "Network Map", icon: Network },
    { id: "block", label: "Block Map", icon: HardDrive },
    { id: "uml", label: "UML Class", icon: Cpu },
  ];

  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 space-y-6">
      
      {/* Type selection grids */}
      <div className="space-y-3.5 select-none">
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
          Diagram Classification
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          {tools.map((t) => {
            const Icon = t.icon;
            const isSelected = selectedType === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onChangeType(t.id)}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                  isSelected
                    ? "bg-blue-650/15 border-blue-500/30 text-blue-400 font-bold"
                    : "bg-slate-950/20 border-slate-900 hover:border-slate-800 text-slate-450 hover:text-slate-200"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                <span className="text-[10px] tracking-wide">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Diagram Prompts */}
      <div className="space-y-3">
        <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block select-none">
          Describe Diagram Structure
        </label>
        <textarea
          value={prompt}
          onChange={(e) => onChangePrompt(e.target.value)}
          placeholder="e.g. Draw authentication flows with validation logic..."
          className="w-full bg-slate-950/40 border border-slate-900 focus:border-slate-800 focus:outline-none rounded-2xl p-4 text-xs text-slate-300 resize-none leading-relaxed transition-all"
          rows={4}
        />
        <button
          onClick={onGenerate}
          disabled={loading || !prompt.trim()}
          className="w-full py-3 bg-gradient-to-r from-blue-650 to-indigo-650 hover:from-blue-600 hover:to-indigo-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md shadow-blue-650/10 flex items-center justify-center gap-1.5 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? "Compiling Graph..." : "Generate Diagram"}
        </button>
      </div>

    </div>
  );
}
