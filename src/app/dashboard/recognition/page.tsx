"use client";

import React, { useState, useEffect } from "react";
import { Layers, Sparkles, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { PDFUploader } from "@/components/PDFUploader";
import { TemplatePreview } from "@/components/TemplatePreview";
import { RecordBuilderPanel } from "@/components/RecordBuilderPanel";
import { templateRecognitionService, DetectedRegion } from "@/lib/services/templateRecognitionService";
import { sectionParser } from "@/lib/services/sectionParser";
import { recordBuilderService } from "@/lib/services/recordBuilderService";
import { projectService } from "@/lib/services/projectService";
import { editorService } from "@/lib/services/editorService";

export default function TemplateRecognitionDashboard() {
  const { user } = useAuth();
  const router = useRouter();

  // Loader & configuration
  const [loading, setLoading] = useState(false);
  const [uploadedPages, setUploadedPages] = useState<{ pageNumber: number; imageUrl: string }[]>([]);
  const [regions, setRegions] = useState<DetectedRegion[]>([]);
  const [activeRegionId, setActiveRegionId] = useState<string | null>(null);
  const [projectsList, setProjectsList] = useState<{ id: string; title: string }[]>([]);

  useEffect(() => {
    async function loadProjects() {
      try {
        const list = await projectService.getProjects(user?.id);
        setProjectsList(list.map((p) => ({ id: p.id, title: p.title })));
      } catch (err) {
        console.error("Failed to load projects list:", err);
      }
    }
    loadProjects();
  }, [user]);

  // Handle uploading and parsing
  const handleUploadComplete = async (pages: { pageNumber: number; imageUrl: string }[]) => {
    setUploadedPages(pages);
    setLoading(true);
    try {
      const detected = await templateRecognitionService.detectSections(pages);
      setRegions(detected);
      if (detected.length > 0) {
        setActiveRegionId(detected[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSectionName = (id: string, name: string) => {
    setRegions((prev) =>
      prev.map((r) => (r.id === id ? { ...r, sectionName: name } : r))
    );
  };

  const handleUpdateText = (id: string, text: string) => {
    setRegions((prev) =>
      prev.map((r) => (r.id === id ? { ...r, extractedText: text } : r))
    );
  };

  // Auto Fill: Clean formatting/case styles automatically
  const handleAutoFill = () => {
    setRegions((prev) =>
      prev.map((r) => ({
        ...r,
        extractedText: r.extractedText.trim().replace(/\s+/g, " "),
      }))
    );
  };

  const handleSendToEditor = async (projectId: string | "new") => {
    if (regions.length === 0) return;

    // Map detected regions to ParsedSections
    const parsedSections = regions.map((r) => sectionParser.parseRegion(r));
    const markdown = recordBuilderService.buildNotebookMarkdown(parsedSections);

    try {
      if (projectId === "new") {
        const created = await projectService.createProject(
          {
            title: `OCR Record: ${new Date().toLocaleDateString()}`,
            subject: "Lab Study",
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
      console.error("Exporting record failed:", err);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-4 sm:p-8 space-y-6 text-slate-100 relative">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
              Smart Template Recognition & Builder
            </h1>
            <Layers className="h-4.5 w-4.5 text-blue-400 animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Upload images/PDF reference files to detect layout blocks (Aim, Algorithm, Code) and build records instantly.
          </p>
        </div>
      </div>

      {/* Main dashboard splits */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Upload drag/drop & Page Boundary Overlays */}
        <div className="xl:col-span-5 space-y-6">
          <PDFUploader
            onUploadComplete={handleUploadComplete}
            loading={loading}
            setLoading={setLoading}
          />

          <TemplatePreview
            pages={uploadedPages}
            regions={regions}
            activeRegionId={activeRegionId}
            onSelectRegion={setActiveRegionId}
          />
        </div>

        {/* Right Side: Map adjustment workspace and record creation panel */}
        <div className="xl:col-span-7">
          <RecordBuilderPanel
            regions={regions}
            activeRegionId={activeRegionId}
            onSelectRegion={setActiveRegionId}
            onUpdateSectionName={handleUpdateSectionName}
            onUpdateText={handleUpdateText}
            onSendToEditor={handleSendToEditor}
            projects={projectsList}
            onAutoFill={handleAutoFill}
            loading={loading}
          />
        </div>

      </div>

    </div>
  );
}
