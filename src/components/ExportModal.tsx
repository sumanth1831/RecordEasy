"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Sparkles, 
  Info, 
  Download, 
  Share2, 
  Copy, 
  FolderOpen, 
  History,
  FileText,
  AlertCircle
} from "lucide-react";
import { ExportPanel, ExportOptions } from "./ExportPanel";
import { PDFPreviewCard } from "./PDFPreviewCard";
import { ExportProgress } from "./ExportProgress";
import { ExportHistoryCard, ExportHistoryItem } from "./ExportHistoryCard";
import confetti from "canvas-confetti";
import { PDFRenderer } from "./PDFRenderer";
import { downloadManager } from "@/lib/services/downloadManager";


interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string;
  projectId: string;
  subject?: string;
  theory?: string;
  code?: string;
  algorithm?: string;
  conclusion?: string;
  output?: string;
  onDuplicateProject?: () => void;
}

export function ExportModal({
  isOpen,
  onClose,
  projectTitle,
  projectId,
  subject = "General",
  theory = "",
  code = "",
  algorithm = "",
  conclusion = "",
  output = "",
  onDuplicateProject,
}: ExportModalProps) {
  // Phase handling: "options" | "progress" | "complete"
  const [phase, setPhase] = useState<"options" | "progress" | "complete">("options");

  // Export options state
  const [options, setOptions] = useState<ExportOptions>({
    pageSize: "A4",
    paperType: "ruled",
    penColor: "blue",
    writingStyle: "font-handwriting-architects",
    margins: "medium",
    quality: "standard",
  });

  // Progress metrics
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Export history state (persisted)
  const [historyItems, setHistoryItems] = useState<ExportHistoryItem[]>([]);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [duplicateSuccess, setDuplicateSuccess] = useState(false);

  // Load history from localStorage
  useEffect(() => {
    if (typeof window !== "undefined" && isOpen) {
      const stored = localStorage.getItem("recordeasy_export_history");
      if (stored) {
        setHistoryItems(JSON.parse(stored));
      } else {
        const dummyHistory: ExportHistoryItem[] = [
          {
            id: "eh-1",
            fileName: "Computer_Networks_Lab_Report_1.pdf",
            date: new Date(Date.now() - 86400000 * 2).toISOString(),
            pages: 4,
            pageSize: "A4",
            paperType: "ruled",
          },
          {
            id: "eh-2",
            fileName: "DBMS_Assignment_Feedback.pdf",
            date: new Date(Date.now() - 86400000 * 5).toISOString(),
            pages: 2,
            pageSize: "Letter",
            paperType: "plain",
          }
        ];
        localStorage.setItem("recordeasy_export_history", JSON.stringify(dummyHistory));
        setHistoryItems(dummyHistory);
      }
    }
  }, [isOpen]);

  // Handle Export Pipeline Trigger
  const handleStartExport = async () => {
    setPhase("progress");
    setProgress(0);
    setCurrentStep(1);

    try {
      await downloadManager.runPDFGenerationPipeline(
        projectId,
        projectTitle,
        {
          pageSize: options.pageSize,
          quality: options.quality,
        },
        ({ progress: nextProgress, currentStep: nextStep }) => {
          setProgress(nextProgress);
          setCurrentStep(nextStep);
        }
      );

      // Celebrate and transition
      confetti({
        particleCount: 80,
        spread: 50,
        origin: { y: 0.6 },
        colors: ["#3b82f6", "#10b981", "#6366f1"],
      });
      setPhase("complete");
      
      // Reload history
      const stored = localStorage.getItem("recordeasy_export_history");
      if (stored) setHistoryItems(JSON.parse(stored));
    } catch (err) {
      console.error(err);
      setPhase("options");
      alert("Error generating PDF document. Please check console logs.");
    }
  };

  // Re-download past exports
  const handleReDownload = (item: ExportHistoryItem) => {
    alert(`Downloading ${item.fileName} from archives...`);
  };

  // Delete past history exports
  const handleDeleteHistory = (id: string) => {
    const updated = historyItems.filter((item) => item.id !== id);
    setHistoryItems(updated);
    localStorage.setItem("recordeasy_export_history", JSON.stringify(updated));
  };

  // Actions
  const handleDownloadPdf = () => {
    alert(`Downloading simulated PDF File: ${projectTitle.replace(/\s+/g, "_")}_Export.pdf`);
  };

  const handleShare = () => {
    setShareSuccess(true);
    navigator.clipboard.writeText(window.location.origin + `/editor?id=${projectId}`);
    setTimeout(() => setShareSuccess(false), 2500);
  };

  const handleDuplicate = () => {
    if (onDuplicateProject) {
      onDuplicateProject();
      setDuplicateSuccess(true);
      setTimeout(() => setDuplicateSuccess(false), 2500);
    }
  };

  // Estimate file size in mock MBs
  const getFileSizeEstimate = () => {
    const pages = 3;
    const factor = options.quality === "high" ? 1.8 : 0.8;
    return (pages * factor).toFixed(1) + " MB";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-slate-900 border border-slate-850 rounded-3xl w-full max-w-4xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row h-full max-h-[85vh]"
      >
        {/* Header Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-950 border border-slate-850 text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Phase Options: Left Option configs */}
        {phase === "options" && (
          <>
            {/* Options Panel (Left) */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto border-b md:border-b-0 md:border-r border-slate-850 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-black text-white flex items-center gap-1.5">
                    <Sparkles className="h-5 w-5 text-blue-400" />
                    Configure PDF Export
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Customize formatting preferences to output assignment sheets.
                  </p>
                </div>

                <ExportPanel options={options} onChange={setOptions} />
              </div>

              <div className="pt-6 mt-6 border-t border-slate-850">
                <button
                  onClick={handleStartExport}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl text-xs font-extrabold text-white flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/10 cursor-pointer transition-all hover:scale-[1.01]"
                >
                  <Download className="h-4.5 w-4.5" />
                  Generate Document PDF
                </button>
              </div>
            </div>

            {/* Preview Thumbnails and History Panel (Right) */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 bg-slate-950/20 overflow-y-auto space-y-8">
              
              {/* Document Overview */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-wider font-bold text-slate-500">
                  Export Document Overview
                </h3>

                <div className="bg-slate-950/50 border border-slate-900 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Total Page Count:</span>
                    <span className="font-bold text-white">3 Pages</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Estimated File Size:</span>
                    <span className="font-bold text-white">{getFileSizeEstimate()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Target Resolution:</span>
                    <span className="font-bold text-white capitalize">
                      {options.quality === "high" ? "High Definition" : "Standard Print"}
                    </span>
                  </div>
                </div>

                {/* Thumbnails row */}
                <div className="flex gap-4 overflow-x-auto py-2 shrink-0">
                  <PDFPreviewCard pageNumber={1} options={options} title={projectTitle} />
                  <PDFPreviewCard pageNumber={2} options={options} title={projectTitle} />
                  <PDFPreviewCard pageNumber={3} options={options} title={projectTitle} />
                </div>
              </div>

              {/* Export history list */}
              <div className="space-y-4 pt-2 border-t border-slate-850/50">
                <h3 className="text-xs uppercase tracking-wider font-bold text-slate-550 flex items-center gap-1.5">
                  <History className="h-3.5 w-3.5 text-blue-450" />
                  Export Archives History
                </h3>

                <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                  {historyItems.length > 0 ? (
                    historyItems.map((item) => (
                      <ExportHistoryCard
                        key={item.id}
                        item={item}
                        onDownload={handleReDownload}
                        onDelete={handleDeleteHistory}
                      />
                    ))
                  ) : (
                    <div className="p-6 text-center border border-dashed border-slate-800 rounded-2xl text-slate-550 text-xs">
                      No archived exports. Generate a PDF to create logs.
                    </div>
                  )}
                </div>
              </div>

            </div>
          </>
        )}

        {/* Phase Progress: Renders status indicator */}
        {phase === "progress" && (
          <div className="w-full p-8 sm:p-12 flex flex-col justify-center items-center max-w-xl mx-auto space-y-6">
            <h2 className="text-lg font-extrabold text-white text-center">
              Generating Document PDF
            </h2>
            <div className="w-full">
              <ExportProgress progress={progress} currentStep={currentStep} />
            </div>
          </div>
        )}

        {/* Phase Complete: Final options */}
        {phase === "complete" && (
          <div className="w-full p-8 sm:p-12 flex flex-col justify-center items-center max-w-md mx-auto space-y-6 text-center">
            
            {/* Header info icon */}
            <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 animate-pulse">
              <Sparkles className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white tracking-wide">
                Download Ready!
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                Your handwritten formatting assignment has compiled successfully. Ready for download.
              </p>
            </div>

            {/* Action buttons */}
            <div className="w-full space-y-3 pt-4">
              {/* Download button */}
              <button
                onClick={handleDownloadPdf}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/10 cursor-pointer"
              >
                <Download className="h-4.5 w-4.5" />
                Download PDF Document
              </button>

              {/* Share button */}
              <button
                onClick={handleShare}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border ${
                  shareSuccess
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : "bg-slate-950 hover:bg-slate-850 border-slate-800 text-slate-350 hover:text-white"
                }`}
              >
                <Share2 className="h-4 w-4" />
                {shareSuccess ? "Link Copied!" : "Share Link"}
              </button>

              {/* Duplicate project */}
              <button
                onClick={handleDuplicate}
                disabled={!onDuplicateProject}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border ${
                  duplicateSuccess
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : "bg-slate-950 hover:bg-slate-850 border-slate-800 text-slate-350 hover:text-white"
                }`}
              >
                <Copy className="h-4 w-4" />
                {duplicateSuccess ? "Project Duplicated!" : "Duplicate Project"}
              </button>

              {/* Open project / Back to editor */}
              <button
                onClick={() => {
                  setPhase("options");
                }}
                className="w-full py-2.5 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-350 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <FolderOpen className="h-4 w-4" />
                Adjust Layout Formatting
              </button>
            </div>

            {/* Back to editor text link */}
            <button
              onClick={onClose}
              className="text-xs text-slate-500 hover:text-slate-350 underline transition-colors cursor-pointer pt-2"
            >
              Back to Editor Workspace
            </button>

          </div>
        )}

      </motion.div>

      {/* Offscreen print node generator */}
      <PDFRenderer
        options={options}
        projectTitle={projectTitle}
        subject={subject}
        theory={theory}
        code={code}
        algorithm={algorithm}
        conclusion={conclusion}
        output={output}
      />
    </div>
  );
}
