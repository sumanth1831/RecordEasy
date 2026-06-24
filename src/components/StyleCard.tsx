"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Check } from "lucide-react";

export interface StyleCardProps {
  id: string;
  name: string;
  className: string;
  description: string;
  defaultPenColor: "Blue" | "Black";
  sampleText?: string;
  isSelected?: boolean;
  onSelect?: () => void;
}

export function StyleCard({
  id,
  name,
  className,
  description,
  defaultPenColor,
  sampleText = "The quick brown fox jumps over the lazy dog.",
  isSelected = false,
  onSelect,
}: StyleCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`bg-slate-900/30 hover:bg-slate-900/50 border ${
        isSelected ? "border-blue-500/80 ring-2 ring-blue-500/20" : "border-slate-800/80 hover:border-slate-700/80"
      } rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group`}
    >
      <div className="space-y-4">
        {/* Style Preview Canvas */}
        <div className="bg-[#fbf9f5] border border-slate-200/80 rounded-2xl p-4 min-h-[90px] flex items-center relative overflow-hidden shadow-inner select-none">
          {/* Ruling lines simulation */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.06)_1px,transparent_1px)] bg-[size:100%_1.5rem] opacity-70 pointer-events-none" />
          <div className="absolute top-0 bottom-0 left-6 w-[1px] bg-red-400/40 pointer-events-none" />
          <p
            className={`${className} text-xl w-full text-left pl-4 leading-[1.5rem] ${
              defaultPenColor === "Blue" ? "text-blue-700" : "text-slate-900"
            }`}
          >
            {sampleText}
          </p>
        </div>

        {/* Info */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-slate-100 group-hover:text-white transition-colors">{name}</h4>
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                defaultPenColor === "Blue"
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "bg-slate-500/10 text-slate-400 border border-slate-500/20"
              }`}
            >
              {defaultPenColor} Pen
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">{description}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="p-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-rose-450 transition-colors relative"
          aria-label="Toggle Favorite"
        >
          <motion.div
            animate={{ scale: isFavorite ? [1, 1.3, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            <Heart className={`h-4.5 w-4.5 ${isFavorite ? "fill-rose-500 text-rose-500" : ""}`} />
          </motion.div>
        </button>

        {/* Select Button */}
        <button
          onClick={onSelect}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-semibold transition-all ${
            isSelected
              ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/10"
              : "bg-slate-800 hover:bg-slate-755 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700"
          }`}
        >
          {isSelected ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Selected
            </>
          ) : (
            "Select Style"
          )}
        </button>
      </div>
    </motion.div>
  );
}
