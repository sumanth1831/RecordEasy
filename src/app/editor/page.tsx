"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { 
  ArrowLeft, 
  Save, 
  Download, 
  Printer, 
  Settings2, 
  FileText, 
  Sparkles,
  Check, 
  Code2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  BookOpen,
  Info,
  Calendar
} from "lucide-react";
import { ExportModal } from "@/components/ExportModal";
import { projectService } from "@/lib/services/projectService";
import { editorService } from "@/lib/services/editorService";
import { useAuth } from "@/context/AuthContext";


interface Project {
  id: string;
  title: string;
  subject?: string;
  projectType?: string;
  status?: string;
  content?: string; // fallback
  theory?: string;
  code?: string;
  algorithm?: string;
  conclusion?: string;
  output?: string;
  style: string;
  template: string;
  inkColor: string;
  updatedAt: string;
}

const fontOptions = [
  { id: "font-handwriting-architects", name: "Engineering Style" },
  { id: "font-handwriting-indie", name: "Neat Style" },
  { id: "font-handwriting-shadows", name: "Fast Writing" },
];

const templateOptions = [
  { id: "paper-ruled", name: "Ruled Page" },
  { id: "paper-blank", name: "Plain Page" },
];

const inkOptions = [
  { id: "text-blue-700", name: "Blue Ink", bg: "bg-blue-700" },
  { id: "text-slate-900", name: "Black Ink", bg: "bg-slate-900" },
];

type TabType = "theory" | "code" | "algorithm" | "conclusion" | "output";

function EditorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const projectId = searchParams.get("id");

  const [project, setProject] = useState<Project | null>(null);
  const [title, setTitle] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("theory");
  
  // Tab States
  const [theory, setTheory] = useState("");
  const [code, setCode] = useState("");
  const [algorithm, setAlgorithm] = useState("");
  const [conclusion, setConclusion] = useState("");
  const [output, setOutput] = useState("");

  // Styling properties
  const [style, setStyle] = useState("font-handwriting-architects");
  const [template, setTemplate] = useState("paper-ruled");
  const [inkColor, setInkColor] = useState("text-blue-700");
  
  // Custom preview preferences
  const [zoom, setZoom] = useState(1.0);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");

  const { user } = useAuth();

  // Load project details
  useEffect(() => {
    async function load() {
      if (projectId) {
        try {
          const list = await projectService.getProjects(user?.id);
          const match = list.find((p) => p.id === projectId);
          if (match) {
            setProject(match as any);
            setTitle(match.title);
            setStyle(match.style || "font-handwriting-architects");
            setTemplate(match.template || "paper-ruled");
            setInkColor(match.inkColor || "text-blue-700");

            // Load saved pages
            const pages = await editorService.getProjectPages(projectId);
            const theoryPage = pages.find(p => p.page_number === 1)?.content || match.theory || "";
            const codePage = pages.find(p => p.page_number === 2)?.content || match.code || "";
            const algorithmPage = pages.find(p => p.page_number === 3)?.content || match.algorithm || "";
            const conclusionPage = pages.find(p => p.page_number === 4)?.content || match.conclusion || "";
            const outputPage = pages.find(p => p.page_number === 5)?.content || match.output || "";

            setTheory(theoryPage);
            setCode(codePage);
            setAlgorithm(algorithmPage);
            setConclusion(conclusionPage);
            setOutput(outputPage);
          }
        } catch (err) {
          console.error(err);
        }
      }
    }
    load();
  }, [projectId, user]);

  // Save changes wrapper
  const saveProjectData = async (manual = false) => {
    if (!project) return;
    if (manual) setSaveStatus("saving");

    try {
      // 1. Update Project Metadata
      await projectService.updateProject(project.id, {
        title,
        style,
        template,
        inkColor,
      });

      // 2. Save individual page contents to Pages table
      await editorService.saveProjectPage(project.id, 1, theory);
      await editorService.saveProjectPage(project.id, 2, code);
      await editorService.saveProjectPage(project.id, 3, algorithm);
      await editorService.saveProjectPage(project.id, 4, conclusion);
      await editorService.saveProjectPage(project.id, 5, output);

      if (manual) {
        confetti({
          particleCount: 50,
          spread: 40,
          origin: { y: 0.9 },
          colors: ["#3b82f6", "#6366f1"]
        });
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2000);
      }
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  const handleDuplicateProject = async () => {
    if (!project) return;
    try {
      await projectService.duplicateProject(project as any, user?.id);
    } catch (err) {
      console.error(err);
    }
  };

  // Autosave triggers on tab text modifications
  useEffect(() => {
    if (!project) return;
    const timer = setTimeout(() => {
      saveProjectData(false);
    }, 1500); // 1.5s debounce

    return () => clearTimeout(timer);
  }, [theory, code, algorithm, conclusion, output, title, style, template, inkColor]);

  // Aggregate tabs preview structure
  const getFullNotebookContent = () => {
    let text = "";
    text += `SUBJECT: ${project?.subject || "General Study"}\n`;
    text += `TITLE: ${title || "Untitled Note"}\n`;
    text += `DATE: ${new Date(project?.updatedAt || "").toLocaleDateString()}\n`;
    text += `-----------------------------------------------\n\n`;

    if (theory.trim()) {
      text += `I. THEORY\n${theory}\n\n`;
    }
    if (code.trim()) {
      text += `II. SOURCE CODE\n${code}\n\n`;
    }
    if (algorithm.trim()) {
      text += `III. ALGORITHM\n${algorithm}\n\n`;
    }
    if (conclusion.trim()) {
      text += `IV. CONCLUSION\n${conclusion}\n\n`;
    }
    if (output.trim()) {
      text += `V. TEST OUTPUT\n${output}\n\n`;
    }

    if (!theory && !code && !algorithm && !conclusion && !output) {
      text += `Start filling out tabs on the left editor workspace to populate this preview pad...`;
    }

    return text;
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        Loading assignment editor...
      </div>
    );
  }

  const tabs: { id: TabType; name: string }[] = [
    { id: "theory", name: "1. Theory" },
    { id: "code", name: "2. Code" },
    { id: "algorithm", name: "3. Algorithm" },
    { id: "conclusion", name: "4. Conclusion" },
    { id: "output", name: "5. Output" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col no-print text-slate-100">
      {/* Top Header */}
      <header className="h-16 bg-slate-900/40 border-b border-slate-900 px-4 sm:px-6 flex items-center justify-between z-20 shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            href="/dashboard/projects"
            className="p-2 hover:bg-slate-900 rounded-xl text-slate-400 hover:text-white transition-all shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-transparent border-b border-transparent hover:border-slate-800 focus:border-blue-500 focus:outline-none text-white font-bold text-sm sm:text-base px-1 py-0.5 rounded transition-all min-w-[150px] w-full"
            placeholder="Name your assignment..."
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-slate-500 hidden sm:inline">Autosaved Draft</span>
          <button
            onClick={() => saveProjectData(true)}
            className="px-3.5 py-2 bg-slate-900 border border-slate-850 hover:bg-slate-850 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all text-slate-200 cursor-pointer"
          >
            {saveStatus === "saving" ? (
              <span>Saving...</span>
            ) : saveStatus === "saved" ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" /> Saved
              </>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save Draft
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main split viewport layout */}
      <div className="flex-grow flex flex-col md:flex-row overflow-hidden h-[calc(100vh-4rem)]">
        
        {/* LEFT PANEL: Tabbed Workspace */}
        <div className="w-full md:w-5/12 border-b md:border-b-0 md:border-r border-slate-900 flex flex-col overflow-y-auto">
          {/* Tab buttons */}
          <div className="border-b border-slate-900 bg-slate-900/10 p-2 flex flex-wrap gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-blue-600/10 text-blue-400 border border-blue-500/10"
                    : "hover:bg-slate-900 hover:text-white border border-transparent text-slate-500"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Tab content textareas */}
          <div className="p-6 flex-grow flex flex-col space-y-4">
            <div className="flex justify-between items-center text-xs text-slate-400 uppercase tracking-wider font-bold">
              <span>Editing {activeTab} section</span>
              <span className="text-[10px] text-blue-400 font-mono">Autosave Active</span>
            </div>

            {activeTab === "theory" && (
              <textarea
                value={theory}
                onChange={(e) => setTheory(e.target.value)}
                placeholder="Write theoretical explanations, descriptions, or assignment questions..."
                className="w-full flex-grow min-h-[300px] bg-slate-950 border border-slate-850 rounded-2xl p-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-mono leading-relaxed"
              />
            )}

            {activeTab === "code" && (
              <div className="flex-grow flex flex-col space-y-2">
                <span className="text-[10px] text-slate-500 leading-normal block">
                  Write C/Python/Java source codes below. Previews will automatically render in monospaced handwritten script.
                </span>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Paste or write programming code here..."
                  className="w-full flex-grow min-h-[300px] bg-slate-950 border border-slate-850 rounded-2xl p-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-mono leading-relaxed"
                />
              </div>
            )}

            {activeTab === "algorithm" && (
              <textarea
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
                placeholder="Detail algorithms, step-by-step procedures, or logical structures..."
                className="w-full flex-grow min-h-[300px] bg-slate-950 border border-slate-850 rounded-2xl p-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-mono leading-relaxed"
              />
            )}

            {activeTab === "conclusion" && (
              <textarea
                value={conclusion}
                onChange={(e) => setConclusion(e.target.value)}
                placeholder="Write summaries, project findings, or conclusion notes..."
                className="w-full flex-grow min-h-[300px] bg-slate-950 border border-slate-850 rounded-2xl p-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-mono leading-relaxed"
              />
            )}

            {activeTab === "output" && (
              <textarea
                value={output}
                onChange={(e) => setOutput(e.target.value)}
                placeholder="Paste command outputs, compile records, or verify charts..."
                className="w-full flex-grow min-h-[300px] bg-slate-950 border border-slate-850 rounded-2xl p-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-mono leading-relaxed"
              />
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Live Notebook Preview & Config Panel */}
        <div className="w-full md:w-7/12 bg-slate-900/30 flex flex-col justify-between overflow-hidden relative">
          
          {/* Config Toolbar */}
          <div className="border-b border-slate-900 bg-slate-900/10 p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap gap-4 items-center">
              {/* Pen Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Pen:</span>
                <div className="flex gap-1">
                  {inkOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setInkColor(opt.id)}
                      className={`h-5 w-5 rounded-full border ${opt.bg} transition-all ${
                        inkColor === opt.id ? "scale-110 border-blue-500" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                      title={opt.name}
                    />
                  ))}
                </div>
              </div>

              {/* Page Style Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Page:</span>
                <select
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 text-[11px] text-slate-300 focus:outline-none"
                >
                  {templateOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                  ))}
                </select>
              </div>

              {/* Writing Font Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Writing Style:</span>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 text-[11px] text-slate-300 focus:outline-none"
                >
                  {fontOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Zoom Controls & Page Counter */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Zoom:</span>
              <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-lg p-0.5">
                <button
                  onClick={() => setZoom(Math.max(0.7, zoom - 0.1))}
                  className="p-1 hover:text-white text-slate-400"
                  title="Zoom Out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="text-[10px] px-1 font-semibold text-slate-300">{Math.round(zoom * 100)}%</span>
                <button
                  onClick={() => setZoom(Math.min(1.4, zoom + 0.1))}
                  className="p-1 hover:text-white text-slate-400"
                  title="Zoom In"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Page Counter */}
              <div className="px-2 py-1 bg-slate-900 border border-slate-850 rounded-lg text-[10px] font-bold text-slate-400">
                Page 1 of 1
              </div>
            </div>
          </div>

          {/* Main Visual Sheet scroll canvas */}
          <div className="flex-grow overflow-y-auto p-6 sm:p-8 flex justify-center items-start h-[calc(100%-6rem)]">
            <div 
              style={{ 
                transform: `scale(${zoom})`,
                transformOrigin: "top center",
                backgroundColor: "#fbf9f5"
              }}
              className={`w-full max-w-[21cm] min-h-[29.7cm] shadow-2xl rounded-2xl relative p-12 transition-transform duration-200 border border-slate-200/50 flex flex-col print-page overflow-hidden shrink-0 sticky top-0`}
            >
              {/* Paper Ring Binding simulation */}
              <div className="absolute left-3 top-0 bottom-0 flex flex-col justify-around py-4 w-4 no-print">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="h-3 w-3 rounded-full bg-slate-400/20 border border-slate-400/40" />
                ))}
              </div>

              {/* Simulated paper style */}
              <div 
                style={{
                  backgroundImage: 
                    template === "paper-ruled" 
                      ? `linear-gradient(rgba(0,0,0,0) 0%, rgba(37, 99, 235, 0.1) 0%)` 
                      : "none",
                  backgroundSize: 
                    template === "paper-ruled" 
                      ? `100% 2rem` 
                      : "none",
                  lineHeight: `2rem`,
                  backgroundColor: "#fbf9f5"
                }}
                className="w-full h-full min-h-[26cm] pl-8 relative text-left"
              >
                {/* Margin line */}
                {template !== "paper-blank" && (
                  <div className="absolute top-0 bottom-0 left-8 w-[2px] bg-rose-500/35 border-r border-rose-500/20 h-full" />
                )}

                {/* Printable text */}
                <div 
                  style={{
                    fontSize: `18px`,
                    lineHeight: `2rem`,
                    paddingLeft: template !== "paper-blank" ? "1.5rem" : "0rem"
                  }}
                  className={`${style} ${inkColor} whitespace-pre-wrap select-text break-words pt-1.5`}
                >
                  {getFullNotebookContent()}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Toolbar */}
          <div className="border-t border-slate-900 bg-slate-950 p-4 flex flex-col sm:flex-row items-center justify-between gap-3 z-10">
            <button
              onClick={() => saveProjectData(true)}
              className="w-full sm:w-auto px-4 py-2.5 bg-slate-900 border border-slate-850 hover:bg-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-300 cursor-pointer"
            >
              <Save className="h-4 w-4" /> Save Draft
            </button>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => saveProjectData(false)}
                className="px-4 py-2.5 bg-slate-900 border border-slate-850 hover:bg-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-300 cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" /> Generate Preview
              </button>

              <button
                onClick={() => setShowPdfModal(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/10 cursor-pointer"
              >
                <Download className="h-4 w-4" /> Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced PDF Export System Modal */}
      <ExportModal
        isOpen={showPdfModal}
        onClose={() => setShowPdfModal(false)}
        projectTitle={title}
        projectId={project.id}
        subject={project.subject}
        theory={theory}
        code={code}
        algorithm={algorithm}
        conclusion={conclusion}
        output={output}
        onDuplicateProject={handleDuplicateProject}
      />

      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body, html {
            background-color: white !important;
            color: black !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .print-page {
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            transform: scale(1) !important;
            width: 100% !important;
            max-width: 100% !important;
            min-height: 100% !important;
            margin: 0 !important;
            padding: 2cm 1.5cm !important;
          }
        }
      `}</style>
    </div>
  );
}

export default function Editor() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">Loading editor page...</div>}>
      <EditorContent />
    </Suspense>
  );
}
