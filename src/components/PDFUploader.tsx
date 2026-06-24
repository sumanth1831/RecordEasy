"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, CheckCircle2, FileText, ArrowRight } from "lucide-react";

interface PDFUploaderProps {
  onUploadComplete: (pages: { pageNumber: number; imageUrl: string }[]) => void;
  loading: boolean;
  setLoading: (l: boolean) => void;
}

export function PDFUploader({ onUploadComplete, loading, setLoading }: PDFUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileDetails, setFileDetails] = useState<{ name: string; size: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateProgress = async (file: File) => {
    setLoading(true);
    setFileDetails({
      name: file.name,
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
    });

    for (let i = 1; i <= 10; i++) {
      await new Promise(r => setTimeout(r, 150));
      setProgress(i * 10);
    }

    // Return mockup pages to callback
    onUploadComplete([
      {
        pageNumber: 1,
        imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
      },
      {
        pageNumber: 2,
        imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      }
    ]);
    setLoading(false);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      simulateProgress(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateProgress(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-4">
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
          dragActive
            ? "border-blue-500 bg-blue-500/5"
            : "border-slate-800 bg-slate-900/10 hover:border-slate-700 hover:bg-slate-900/20"
        } ${loading && "pointer-events-none opacity-60"}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.png,.jpg,.jpeg"
          onChange={handleFileInput}
          className="hidden"
        />

        <div className="h-14 w-14 rounded-full bg-slate-900 border border-slate-850 flex items-center justify-center mb-4 text-slate-400 group-hover:text-white transition-all shadow-inner">
          <UploadCloud className="h-6 w-6" />
        </div>

        <h3 className="text-sm font-bold text-white mb-1">
          Upload reference templates
        </h3>
        <p className="text-xs text-slate-400 max-w-[280px] leading-relaxed">
          Drag and drop PDF, DOCX, or PNG/JPG images here. Max size limit 15MB.
        </p>
      </div>

      {loading && fileDetails && (
        <div className="bg-slate-900/40 border border-slate-900 p-4.5 rounded-2xl space-y-3.5 select-none">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/10">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-slate-200 truncate">{fileDetails.name}</h4>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{fileDetails.size}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <span>Extracting Pages</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
