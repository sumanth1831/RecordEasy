"use client";

import React from "react";
import { CheckCircle2, Loader2, Award } from "lucide-react";
import { motion } from "framer-motion";

interface ExportProgressProps {
  progress: number; // 0 to 100
  currentStep: 1 | 2 | 3 | 4;
}

const STEPS = [
  { id: 1, name: "Preparing Pages" },
  { id: 2, name: "Rendering Notebook" },
  { id: 3, name: "Generating PDF" },
  { id: 4, name: "Download Ready" },
];

export function ExportProgress({ progress, currentStep }: ExportProgressProps) {
  return (
    <div className="space-y-6 text-slate-100 select-none py-2">
      
      {/* Progress Percentage Display */}
      <div className="text-center space-y-2">
        <div className="text-3xl font-black text-white tracking-wider flex items-center justify-center gap-2">
          {progress < 100 ? (
            <>
              <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
              <span>{progress}%</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-7 w-7 text-emerald-400 animate-bounce" />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Ready!
              </span>
            </>
          )}
        </div>
        <p className="text-xs text-slate-400">
          {progress < 100 ? "Processing assignment layout and script styles..." : "Your document is fully prepared for download."}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850 relative">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      </div>

      {/* Step Checklist */}
      <div className="space-y-2.5 bg-slate-950/40 p-4 border border-slate-900 rounded-2xl">
        {STEPS.map((step) => {
          const isDone = currentStep > step.id || progress === 100;
          const isActive = currentStep === step.id && progress < 100;

          return (
            <div
              key={step.id}
              className={`flex items-center justify-between text-xs py-1.5 px-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? "bg-blue-600/10 border border-blue-500/10 text-blue-450 font-bold"
                  : isDone
                  ? "text-slate-400 font-semibold"
                  : "text-slate-600"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] opacity-50">0{step.id}</span>
                <span>{step.name}</span>
              </div>

              <div>
                {isDone ? (
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-450" />
                ) : isActive ? (
                  <Loader2 className="h-4 w-4 text-blue-400 animate-spin" />
                ) : (
                  <div className="h-2 w-2 rounded-full bg-slate-800" />
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
