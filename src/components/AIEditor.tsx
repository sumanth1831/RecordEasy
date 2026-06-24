"use client";

import React from "react";
import { Sparkles, Trash2, ClipboardPaste, MessageSquareCode } from "lucide-react";

interface AIEditorProps {
  inputText: string;
  setInputText: (text: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export function AIEditor({ inputText, setInputText, onSubmit, loading }: AIEditorProps) {
  // Counters
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const charCount = inputText.length;

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputText(inputText + text);
    } catch (err) {
      console.warn("Clipboard access denied. Try standard Ctrl+V.");
    }
  };

  const handleClear = () => {
    setInputText("");
  };

  return (
    <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-6 flex flex-col justify-between h-[450px] shadow-sm relative">
      
      {/* Top Header controls */}
      <div className="flex justify-between items-center mb-3.5 select-none">
        <span className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
          <MessageSquareCode className="h-4 w-4 text-blue-400" />
          Raw Input Draft
        </span>

        <div className="flex items-center gap-2">
          {/* Paste */}
          <button
            onClick={handlePaste}
            type="button"
            className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-850 text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-[11px] font-bold cursor-pointer"
            title="Paste clipboard text"
          >
            <ClipboardPaste className="h-3.5 w-3.5" />
            Paste
          </button>
          
          {/* Clear */}
          <button
            onClick={handleClear}
            disabled={!inputText}
            type="button"
            className="p-1.5 rounded-xl hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
            title="Clear all text"
          >
            <Trash2 className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {/* Large Input Text Area */}
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Paste your assignment prompts, slide bullets, raw text notes, or research data here..."
        className="w-full flex-grow bg-slate-950/80 border border-slate-850 focus:border-blue-500/80 rounded-2xl p-4 text-sm text-slate-200 focus:outline-none transition-colors placeholder:text-slate-650 resize-none leading-relaxed font-sans mb-3.5"
        maxLength={3000}
      />

      {/* Footer Metrics & Generate action */}
      <div className="flex items-center justify-between border-t border-slate-850/80 pt-4 gap-4">
        
        {/* Character/Word Counters */}
        <div className="flex gap-4 text-[10px] text-slate-550 font-bold uppercase tracking-wider font-mono select-none">
          <span>{wordCount} Words</span>
          <span>{charCount} / 3000 Characters</span>
        </div>

        {/* Generate Button */}
        <button
          onClick={onSubmit}
          disabled={loading || !inputText.trim()}
          type="button"
          className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-40 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-lg shadow-blue-500/10 cursor-pointer transition-all active:scale-[0.99]"
        >
          <Sparkles className="h-4 w-4" />
          {loading ? "Humanizing..." : "Convert Content"}
        </button>

      </div>

    </div>
  );
}
