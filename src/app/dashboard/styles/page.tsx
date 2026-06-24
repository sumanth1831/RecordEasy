"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StyleCard } from "@/components/StyleCard";
import { NotebookPage } from "@/components/NotebookPage";
import { NotebookToolbar } from "@/components/NotebookToolbar";
import { PageNavigator } from "@/components/PageNavigator";
import { Sparkles, Eye, X, BookOpen } from "lucide-react";

interface FontStyleDefinition {
  id: string;
  name: string;
  className: string;
  description: string;
  defaultPenColor: "Blue" | "Black";
  sampleText: string;
}

const AVAILABLE_STYLES: FontStyleDefinition[] = [
  {
    id: "font-handwriting-architects",
    name: "Engineering Style",
    className: "font-handwriting-architects",
    description: "Highly structured, technical block letters optimized for engineering assignments and diagrams.",
    defaultPenColor: "Blue",
    sampleText: "V_out = -R_f / R_in * V_in. The feedback loop stabilizes the operational amplifier gain.",
  },
  {
    id: "font-handwriting-indie",
    name: "Neat Writing",
    className: "font-handwriting-indie",
    description: "Clean, vertical, and highly readable letters with uniform round loops and comfortable gaps.",
    defaultPenColor: "Blue",
    sampleText: "A binary search tree maintains sorted keys for O(log n) insertions and lookups.",
  },
  {
    id: "font-handwriting-shadows",
    name: "Fast Writing",
    className: "font-handwriting-shadows",
    description: "Slanted, quick-style cursive handwriting representing rapid lecture notes taking.",
    defaultPenColor: "Blue",
    sampleText: "Dijkstra's shortest path utilizes a priority queue to minimize weight calculations.",
  },
  {
    id: "font-handwriting-caveat",
    name: "Cursive Writing",
    className: "font-handwriting-caveat",
    description: "Elegant flowing cursive with connected strokes and a classical homework aesthetics.",
    defaultPenColor: "Blue",
    sampleText: "Euler's Equation holds beautiful mathematical secrets: e^(i*pi) + 1 = 0.",
  },
  {
    id: "font-handwriting-marker",
    name: "Blue Pen Style",
    className: "font-handwriting-marker",
    description: "Handwriting rendered with soft felt-tip blue marker strokes for high legibility.",
    defaultPenColor: "Blue",
    sampleText: "FINAL EXAM PREPARATION: VERIFY MATRIX TRANSFORMATION FORMULAS.",
  },
  {
    id: "font-handwriting-gloria",
    name: "Black Pen Style",
    className: "font-handwriting-gloria",
    description: "Casual blocky writing simulation written with dark gel black ink rollerballs.",
    defaultPenColor: "Black",
    sampleText: "Note that homework submissions must be compiled to PDF format before midnight.",
  },
];

export default function HandwritingStylesLab() {
  // Selection
  const [selectedStyleId, setSelectedStyleId] = useState("font-handwriting-architects");

  // Notebook Page Configurations
  const [pageType, setPageType] = useState<"ruled" | "plain" | "graph">("ruled");
  const [hasLeftMargin, setHasLeftMargin] = useState(true);
  const [hasRightMargin, setHasRightMargin] = useState(true);
  const [penColor, setPenColor] = useState<"blue" | "black">("blue");
  const [writingSpacing, setWritingSpacing] = useState<"compact" | "medium" | "wide">("medium");
  const [zoom, setZoom] = useState(1.0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(3);

  // States
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isDarkModeSimulated, setIsDarkModeSimulated] = useState(false);

  // Selected object properties
  const selectedStyle = AVAILABLE_STYLES.find((s) => s.id === selectedStyleId) || AVAILABLE_STYLES[0];

  const handleSelectStyle = (style: FontStyleDefinition) => {
    setSelectedStyleId(style.id);
    setPenColor(style.defaultPenColor.toLowerCase() as "blue" | "black");
  };

  return (
    <div className="h-full overflow-y-auto p-4 sm:p-8 space-y-6 text-slate-100 relative">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">Handwriting Engine Lab</h1>
            <Sparkles className="h-4 w-4 text-blue-400 animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Choose a handwriting template style, adjust pen types, page rulings, line heights, and view real-time notebook canvas pages.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left Side: 6 Style cards */}
        <div className="xl:col-span-6 space-y-6">
          <h2 className="text-sm uppercase tracking-wider font-bold text-slate-550 flex items-center gap-2 pl-1">
            <span>Available Handwriting Styles</span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AVAILABLE_STYLES.map((style) => (
              <StyleCard
                key={style.id}
                id={style.id}
                name={style.name}
                className={style.className}
                description={style.description}
                defaultPenColor={style.defaultPenColor}
                sampleText={style.sampleText}
                isSelected={selectedStyleId === style.id}
                onSelect={() => handleSelectStyle(style)}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Interactive Notebook Canvas Preview */}
        <div className="xl:col-span-6 space-y-6 xl:sticky xl:top-6">
          <div className="flex justify-between items-center pl-1">
            <h2 className="text-sm uppercase tracking-wider font-bold text-slate-550 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-blue-400" />
              <span>Notebook Preview System</span>
            </h2>
            <div className="text-[10px] bg-slate-800 text-slate-450 px-2 py-0.5 rounded-full border border-slate-700">
              Interactive Sheet
            </div>
          </div>

          {/* Interactive Toolbar controls */}
          <NotebookToolbar
            pageType={pageType}
            setPageType={setPageType}
            hasLeftMargin={hasLeftMargin}
            setHasLeftMargin={setHasLeftMargin}
            hasRightMargin={hasRightMargin}
            setHasRightMargin={setHasRightMargin}
            penColor={penColor}
            setPenColor={setPenColor}
            writingSpacing={writingSpacing}
            setWritingSpacing={setWritingSpacing}
            writingStyle={selectedStyle.className}
            setWritingStyle={(className) => {
              const matched = AVAILABLE_STYLES.find((s) => s.className === className);
              if (matched) setSelectedStyleId(matched.id);
            }}
            zoom={zoom}
            setZoom={setZoom}
            isFullscreen={isFullscreen}
            setIsFullscreen={setIsFullscreen}
            isPreviewMode={isPreviewMode}
            setIsPreviewMode={setIsPreviewMode}
            isDarkModeSimulated={isDarkModeSimulated}
            setIsDarkModeSimulated={setIsDarkModeSimulated}
          />

          {/* Page Preview Wrapper */}
          <div 
            className={`border rounded-3xl p-6 min-h-[500px] max-h-[660px] overflow-auto flex flex-col justify-between items-center transition-all ${
              isDarkModeSimulated 
                ? "bg-slate-900 border-slate-800" 
                : "bg-slate-950/60 border-slate-900 shadow-inner"
            }`}
          >
            {/* The Notebook Page */}
            <div className="w-full flex-1 flex items-start justify-center overflow-auto py-4">
              <NotebookPage
                pageType={pageType}
                hasLeftMargin={hasLeftMargin}
                hasRightMargin={hasRightMargin}
                penColor={penColor}
                writingSpacing={writingSpacing}
                writingStyle={selectedStyle.className}
                zoom={zoom}
                pageNumber={currentPage}
              />
            </div>

            {/* Bottom Navigator */}
            <div className="w-full max-w-[280px] mt-4">
              <PageNavigator
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full Screen Overlay Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col p-6 items-center justify-between overflow-hidden"
          >
            {/* Top Bar inside Fullscreen */}
            <div className="w-full flex items-center justify-between max-w-5xl border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <h3 className="font-extrabold text-slate-100 text-sm tracking-wide">
                  FULLSCREEN PREVIEW LAB ({selectedStyle.name})
                </h3>
              </div>
              <button
                onClick={() => setIsFullscreen(false)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Main Notebook Preview inside Fullscreen */}
            <div className="flex-1 w-full flex items-center justify-center overflow-auto my-6 p-4">
              <div className="bg-[#fbf9f5] rounded-lg shadow-2xl p-2 max-h-[85vh] overflow-auto">
                <NotebookPage
                  pageType={pageType}
                  hasLeftMargin={hasLeftMargin}
                  hasRightMargin={hasRightMargin}
                  penColor={penColor}
                  writingSpacing={writingSpacing}
                  writingStyle={selectedStyle.className}
                  zoom={Math.min(zoom, 1.2)} // cap full screen zoom to fit
                  pageNumber={currentPage}
                />
              </div>
            </div>

            {/* Controls in Fullscreen */}
            <div className="w-full max-w-sm flex items-center justify-center gap-4 border-t border-slate-800/80 pt-4">
              <PageNavigator
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
