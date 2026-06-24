"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, FileText, ChevronRight } from "lucide-react";

interface Template {
  id: string;
  name: string;
  desc: string;
  tone: string;
  previewClass: string;
}

const TEMPLATES: Template[] = [
  {
    id: "paper-ruled",
    name: "Classic Ruled Notebook",
    desc: "Blue-ruled horizontal lines with red left margins. Perfect for class notes, essays, and reports.",
    tone: "bg-[#fbf9f5]",
    previewClass: "paper-ruled",
  },
  {
    id: "paper-grid",
    name: "Engineering Graph Paper",
    desc: "Subtle square grid styling. Ideal for mathematics homework, code structures, diagrams, and engineering lab sheets.",
    tone: "bg-[#fbf9f5]",
    previewClass: "paper-grid",
  },
  {
    id: "paper-legal",
    name: "Yellow Legal Pad",
    desc: "Double margin lines on canary yellow backgrounds. The classic format for outlines and creative drafts.",
    tone: "bg-[#fefce8]",
    previewClass: "paper-legal",
  },
  {
    id: "paper-blank",
    name: "Plain Blank Pad",
    desc: "Clean, distraction-free blank background. Great for freeform designs, drawings, and sketches.",
    tone: "bg-[#fbf9f5]",
    previewClass: "paper-blank",
  }
];

export default function TemplatesPage() {
  const router = useRouter();

  const handleUseTemplate = (templateId: string) => {
    const newProject = {
      id: Math.random().toString(36).substring(2, 11),
      title: `My ${TEMPLATES.find((t) => t.id === templateId)?.name || "Notebook"}`,
      content: "",
      style: "font-handwriting-caveat",
      template: templateId,
      inkColor: "text-blue-700",
      updatedAt: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("recordeasy_projects");
      const currentProjects = stored ? JSON.parse(stored) : [];
      const updated = [newProject, ...currentProjects];
      localStorage.setItem("recordeasy_projects", JSON.stringify(updated));
    }

    router.push(`/editor?id=${newProject.id}`);
  };

  return (
    <div className="h-full overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-100">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-white">Notebook Templates</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">Select a starting page format to initialize your handwritten workspace.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TEMPLATES.map((tpl) => (
          <motion.div
            key={tpl.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => handleUseTemplate(tpl.id)}
            className="bg-slate-900/30 hover:bg-slate-900/50 border border-slate-900 hover:border-slate-800 rounded-3xl p-6 flex flex-col justify-between transition-all group cursor-pointer"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-200 group-hover:text-white transition-colors">{tpl.name}</h3>
                  <p className="text-xs text-slate-500 leading-normal max-w-sm">{tpl.desc}</p>
                </div>
                <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                  <FileText className="h-5 w-5" />
                </span>
              </div>

              {/* Lined/Paper simulator */}
              <div className={`rounded-2xl border border-slate-200/40 p-4 aspect-[2/1] ${tpl.tone} overflow-hidden relative no-print`}>
                <div className="absolute left-1.5 top-0 bottom-0 flex flex-col justify-around py-2 w-2">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-1 w-1 rounded-full bg-slate-400/20" />
                  ))}
                </div>
                <div className={`${tpl.previewClass} w-full h-full min-h-[100px] border-l-0 pl-4 opacity-75`}>
                  <div className="font-handwriting-caveat text-blue-700/30 text-[10px] leading-relaxed pt-1.5 select-none uppercase tracking-wide">
                    RecordEasy Template Canvas Mockup
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-800 text-xs font-bold text-slate-300 rounded-xl flex items-center gap-1 group-hover:text-white transition-all">
                Use Template <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
