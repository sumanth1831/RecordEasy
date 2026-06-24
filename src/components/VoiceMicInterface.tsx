"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Square, Loader2 } from "lucide-react";

interface VoiceMicInterfaceProps {
  isRecording: boolean;
  duration: number;
  onStart: () => void;
  onStop: () => void;
  loading: boolean;
}

export function VoiceMicInterface({
  isRecording,
  duration,
  onStart,
  onStop,
  loading,
}: VoiceMicInterfaceProps) {
  
  // Convert seconds to MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remaining.toString().padStart(2, "0")}`;
  };

  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 flex flex-col items-center justify-center h-[340px] text-center relative select-none">
      
      {/* Wave animation loop in background */}
      <AnimatePresence>
        {isRecording && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={{ scale: 1.8, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut" }}
              className="w-32 h-32 rounded-full bg-blue-500/20 absolute"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0.3 }}
              animate={{ scale: 1.4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.8, delay: 0.6, ease: "easeOut" }}
              className="w-32 h-32 rounded-full bg-indigo-500/20 absolute"
            />
          </div>
        )}
      </AnimatePresence>

      <div className="space-y-6 relative z-10 flex flex-col items-center">
        {/* Timer details */}
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            {isRecording ? "Live Recording Audio" : loading ? "transcribing..." : "Record Lecture notes"}
          </span>
          <div className={`text-3xl font-black font-mono tracking-wider ${isRecording ? "text-red-450" : "text-white"}`}>
            {formatTime(duration)}
          </div>
        </div>

        {/* Large Mic Button */}
        <button
          onClick={isRecording ? onStop : onStart}
          disabled={loading}
          className={`h-24 w-24 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-[0.98] cursor-pointer ${
            isRecording
              ? "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/10 border border-rose-500/20"
              : loading
              ? "bg-slate-950 text-blue-400 border border-slate-850"
              : "bg-gradient-to-br from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/10 border border-blue-500/20"
          }`}
        >
          {loading ? (
            <Loader2 className="h-10 w-10 animate-spin" />
          ) : isRecording ? (
            <Square className="h-9 w-9 fill-white" />
          ) : (
            <Mic className="h-10 w-10" />
          )}
        </button>

        {/* Instructions */}
        <p className="text-xs text-slate-400 max-w-[200px] leading-relaxed">
          {isRecording ? "Press the button again to finish recording." : loading ? "Hold on while we transcribe your details..." : "Press record to start dictating details."}
        </p>
      </div>

    </div>
  );
}
