"use client";

import React, { useState, useEffect } from "react";
import { Workflow, History, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { DiagramToolbar, DiagramType } from "@/components/DiagramToolbar";
import { DiagramCanvas } from "@/components/DiagramCanvas";
import { DiagramPreview } from "@/components/DiagramPreview";
import { DiagramHistoryCard, DiagramHistoryItem } from "@/components/DiagramHistoryCard";
import { diagramService } from "@/lib/services/diagramService";
import { projectService } from "@/lib/services/projectService";
import { editorService } from "@/lib/services/editorService";

const STORAGE_KEY = "recordeasy_diagram_history";

export default function DiagramGeneratorDashboard() {
  const { user } = useAuth();
  const router = useRouter();

  // Settings configs
  const [selectedType, setSelectedType] = useState<DiagramType>("flowchart");
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");

  // Loading states
  const [loading, setLoading] = useState(false);
  const [historyItems, setHistoryItems] = useState<DiagramHistoryItem[]>([]);
  const [projectsList, setProjectsList] = useState<{ id: string; title: string }[]>([]);

  // Load history logs and active projects
  useEffect(() => {
    async function loadData() {
      try {
        if (typeof window !== "undefined") {
          const stored = localStorage.getItem(STORAGE_KEY);
          setHistoryItems(stored ? JSON.parse(stored) : []);
        }

        const list = await projectService.getProjects(user?.id);
        setProjectsList(list.map((p) => ({ id: p.id, title: p.title })));
      } catch (err) {
        console.error("Failed to load diagrams dashboard data:", err);
      }
    }
    loadData();
  }, [user]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);

    try {
      const generatedCode = await diagramService.generateDiagram(selectedType, prompt);
      setCode(generatedCode);

      // Create history items log
      const newItem: DiagramHistoryItem = {
        id: Math.random().toString(36).substring(2, 11),
        prompt,
        type: selectedType,
        code: generatedCode,
        timestamp: new Date().toISOString(),
      };

      const updated = [newItem, ...historyItems];
      setHistoryItems(updated);
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadHistory = (item: DiagramHistoryItem) => {
    setSelectedType(item.type as DiagramType);
    setPrompt(item.prompt);
    setCode(item.code);
  };

  const handleDeleteHistory = (id: string) => {
    const updated = historyItems.filter((i) => i.id !== id);
    setHistoryItems(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  };

  const handleSendToEditor = async (projectId: string | "new") => {
    if (!code) return;

    // Format code block into Mermaid layout format
    const markdown = `
\n\`\`\`mermaid
${code}
\`\`\`\n
    `.trim();

    try {
      if (projectId === "new") {
        const created = await projectService.createProject(
          {
            title: `Diagram Project: ${selectedType.toUpperCase()}`,
            subject: "Lab Graph",
            project_type: "Notebook",
          },
          user?.id
        );

        await editorService.saveProjectPage(created.id, 1, markdown);
        router.push(`/editor?id=${created.id}`);
      } else {
        const existingPages = await editorService.getProjectPages(projectId);
        const theoryPage = existingPages.find((p) => p.page_number === 1)?.content || "";
        const mergedText = theoryPage ? `${theoryPage}\n\n${markdown}` : markdown;

        await editorService.saveProjectPage(projectId, 1, mergedText);
        router.push(`/editor?id=${projectId}`);
      }
    } catch (err) {
      console.error("Insert graph failed:", err);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-4 sm:p-8 space-y-6 text-slate-100 relative">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
              Diagram Generator
            </h1>
            <Workflow className="h-5 w-5 text-indigo-400 animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Describe layouts to generate charts (Flowcharts, ERDs, UML, DFDs) using compiled Mermaid configurations.
          </p>
        </div>
      </div>

      {/* Main split dashboard view */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Toolbar controls & History logs */}
        <div className="xl:col-span-4 space-y-6">
          <DiagramToolbar
            selectedType={selectedType}
            onChangeType={setSelectedType}
            prompt={prompt}
            onChangePrompt={setPrompt}
            onGenerate={handleGenerate}
            loading={loading}
          />

          {/* History prompt logs */}
          <div className="space-y-4 pt-2 border-t border-slate-850/50">
            <h2 className="text-sm uppercase tracking-wider font-bold text-slate-550 flex items-center gap-2 select-none">
              <History className="h-4 w-4 text-indigo-455" />
              <span>Diagram Creation Logs</span>
            </h2>

            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
              {historyItems.length > 0 ? (
                historyItems.map((item) => (
                  <DiagramHistoryCard
                    key={item.id}
                    item={item}
                    onLoad={handleLoadHistory}
                    onDelete={handleDeleteHistory}
                  />
                ))
              ) : (
                <div className="p-6 text-center border border-dashed border-slate-800 rounded-2xl text-slate-550 text-xs select-none">
                  No records stored. Generate charts to cache configurations.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Raw Code Canvas & Interactive Canvas Preview */}
        <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <DiagramCanvas
            code={code}
            onChangeCode={setCode}
            onSendToEditor={handleSendToEditor}
            projects={projectsList}
          />

          <DiagramPreview
            code={code}
            loading={loading}
          />
        </div>

      </div>

    </div>
  );
}
