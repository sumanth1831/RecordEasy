"use client";

import React from "react";
import { ExportOptions } from "./ExportPanel";
import { paginateText } from "./PageBreakHandler";

interface PDFRendererProps {
  options: ExportOptions;
  projectTitle: string;
  subject: string;
  theory: string;
  code: string;
  algorithm: string;
  conclusion: string;
  output: string;
}

export function PDFRenderer({
  options,
  projectTitle,
  subject,
  theory,
  code,
  algorithm,
  conclusion,
  output,
}: PDFRendererProps) {
  // Determine page splitting lines count depending on margins/spacings
  const getLinesPerPage = () => {
    let base = 25;
    if (options.margins === "wide") base -= 3;
    if (options.pageSize === "Letter") base -= 2;
    return base;
  };

  const linesLimit = getLinesPerPage();

  // Aggregate pages
  const compiledPages: { title: string; content: string; type: "text" | "code" }[] = [];

  if (theory.trim()) {
    const theoryPages = paginateText(theory, linesLimit);
    theoryPages.forEach((p, i) =>
      compiledPages.push({ title: `I. THEORY (Part ${i + 1})`, content: p, type: "text" })
    );
  }
  if (code.trim()) {
    const codePages = paginateText(code, linesLimit - 4); // code blocks take slightly more space
    codePages.forEach((p, i) =>
      compiledPages.push({ title: `II. SOURCE CODE (Part ${i + 1})`, content: p, type: "code" })
    );
  }
  if (algorithm.trim()) {
    const algPages = paginateText(algorithm, linesLimit);
    algPages.forEach((p, i) =>
      compiledPages.push({ title: `III. ALGORITHM (Part ${i + 1})`, content: p, type: "text" })
    );
  }
  if (conclusion.trim()) {
    const conclPages = paginateText(conclusion, linesLimit);
    conclPages.forEach((p, i) =>
      compiledPages.push({ title: `IV. CONCLUSION (Part ${i + 1})`, content: p, type: "text" })
    );
  }
  if (output.trim()) {
    const outPages = paginateText(output, linesLimit);
    outPages.forEach((p, i) =>
      compiledPages.push({ title: `V. TEST OUTPUT (Part ${i + 1})`, content: p, type: "text" })
    );
  }

  // Fallback if empty
  if (compiledPages.length === 0) {
    compiledPages.push({
      title: "NOTEBOOK SHEET",
      content: "This document is blank. Write text inside your assignment tabs.",
      type: "text",
    });
  }

  // Styles formatting
  const getLineHeightClass = () => {
    switch (options.margins) {
      case "narrow":
        return "leading-6 text-sm";
      case "wide":
        return "leading-9 text-base";
      case "medium":
      default:
        return "leading-8 text-base";
    }
  };

  const getInkClass = () => {
    return options.penColor === "blue" ? "text-blue-700" : "text-slate-900";
  };

  const getBgClass = () => {
    switch (options.paperType) {
      case "graph":
        return "bg-[linear-gradient(rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.06)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]";
      case "plain":
        return "";
      case "ruled":
      default:
        return "bg-[linear-gradient(rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:100%_2rem]";
    }
  };

  const getMarginClass = () => {
    switch (options.margins) {
      case "narrow":
        return "pl-8 pr-6";
      case "wide":
        return "pl-20 pr-14";
      case "medium":
      default:
        return "pl-14 pr-10";
    }
  };

  return (
    <div 
      id="recordeasy-pdf-render-container" 
      className="absolute top-[-9999px] left-[-9999px] opacity-0 pointer-events-none no-print"
      style={{ width: "210mm" }} // Standard A4 base rendering width
    >
      {compiledPages.map((page, idx) => (
        <div
          key={idx}
          id={`recordeasy-pdf-page-${idx + 1}`}
          className={`w-[210mm] h-[297mm] p-12 relative flex flex-col justify-between overflow-hidden bg-[#fbf9f5] border border-slate-100 ${getBgClass()} ${options.writingStyle} ${getInkClass()} ${getLineHeightClass()}`}
        >
          {/* Ruling Margin Red Line */}
          {options.paperType !== "plain" && (
            <div className="absolute top-0 bottom-0 left-[3rem] w-[1px] bg-red-400/40 h-full pointer-events-none" />
          )}

          {/* Page Content wrapper */}
          <div className={`${getMarginClass()} pt-4 space-y-6 flex-grow`}>
            {/* Header info */}
            <div className="border-b border-dashed border-blue-200/50 pb-2 mb-6 text-xs flex justify-between uppercase opacity-75">
              <span>{subject || "General Study"}</span>
              <span>{projectTitle || "Untitled Note"}</span>
            </div>

            <h2 className="text-xl font-bold underline mb-4">{page.title}</h2>

            {page.type === "code" ? (
              <div className="p-4 border border-slate-350/50 rounded-xl bg-slate-500/5 font-mono text-xs leading-5 whitespace-pre overflow-x-auto text-slate-800">
                {page.content}
              </div>
            ) : (
              <p className="whitespace-pre-wrap leading-8 text-base">{page.content}</p>
            )}
          </div>

          {/* Footer page counter */}
          <div className="flex justify-between items-center text-xs opacity-60 px-12 pb-2">
            <span>Generated via RecordEasy</span>
            <span>Page {idx + 1} of {compiledPages.length}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
