"use client";

import React from "react";
import { MessageSquareText, Loader2 } from "lucide-react";

interface TranscriptionPanelProps {
  transcript: string;
  loading: boolean;
}

export function TranscriptionPanel({ transcript, loading }: TranscriptionPanelProps) {
  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 flex flex-col justify-between h-[340px] shadow-sm relative">
      
      <div className="flex justify-between items-center mb-3.5 select-none">
        <span className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
          <MessageSquareText className="h-4 w-4 text-blue-400" />
          Speech Transcription
        </span>
      </div>

      {/* Main transcript text */}
      <div className="w-full flex-grow bg-slate-950/40 border border-slate-900 rounded-2xl p-4 text-sm text-slate-350 overflow-y-auto leading-relaxed relative font-sans">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center gap-2 text-slate-550 select-none">
            <Loader2 className="h-4.5 w-4.5 animate-spin text-blue-450" />
            <span>Processing speech audio stream...</span>
          </div>
        ) : transcript ? (
          <p className="select-text">{transcript}</p>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-650 text-xs text-center p-6 select-none">
            Dictated recording transcriptions will print here in real-time.
          </div>
        )}
      </div>

    </div>
  );
}
