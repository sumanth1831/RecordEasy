"use client";

import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Terminal, 
  BookOpen, 
  GraduationCap, 
  Compass, 
  HelpCircle, 
  MessagesSquare,
  Cpu,
  History,
  Info
} from "lucide-react";
import { WritingModeCard, WritingMode } from "@/components/WritingModeCard";
import { ToneSelector, WritingTone } from "@/components/ToneSelector";
import { LengthSelector, WritingLength } from "@/components/LengthSelector";
import { AIEditor } from "@/components/AIEditor";
import { AIResponseCard } from "@/components/AIResponseCard";
import { PromptHistoryCard, AIPromptHistoryItem } from "@/components/PromptHistoryCard";
import { ProviderSelector, AIProvider } from "@/components/ProviderSelector";
import { openAIService } from "@/lib/services/openAIService";
import { geminiService } from "@/lib/services/geminiService";
import { promptManager } from "@/lib/services/promptManager";
import { responseFormatter } from "@/lib/services/responseFormatter";
import { aiHistoryService } from "@/lib/services/aiHistoryService";
import { projectService } from "@/lib/services/projectService";
import { editorService } from "@/lib/services/editorService";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const WRITING_MODES: WritingMode[] = [
  {
    id: "engineering",
    name: "Engineering Record Style",
    description: "Formats text to fit lab file formats, complete with Aim, Theory, Procedure, and structured details.",
    icon: Terminal,
  },
  {
    id: "academic",
    name: "Formal Academic Style",
    description: "Polishes grammar to sound sophisticated, appropriate for literature essays and thesis files.",
    icon: GraduationCap,
  },
  {
    id: "simple",
    name: "Simple English",
    description: "Simplifies complex scientific details into easy analogies and terms appropriate for beginners.",
    icon: HelpCircle,
  },
  {
    id: "exam",
    name: "Exam Style",
    description: "Generates point-by-point answers focused on advantages and key terms to score high exam marks.",
    icon: BookOpen,
  },
  {
    id: "teacher",
    name: "Teacher Style",
    description: "Transforms text into a warm, classroom explanation with checkpoint guides and friendly tips.",
    icon: Compass,
  },
  {
    id: "viva",
    name: "Viva Style",
    description: "Outputs high-frequency examiner questions and quick replies to prep for oral vivas.",
    icon: MessagesSquare,
  },
];

export default function AIWritingAssistant() {
  const { user } = useAuth();
  const router = useRouter();

  // AI Configurations
  const [provider, setProvider] = useState<AIProvider>("gemini");
  const [selectedModeId, setSelectedModeId] = useState("engineering");
  const [tone, setTone] = useState<WritingTone>("technical");
  const [length, setLength] = useState<WritingLength>("medium");

  // Inputs/Outputs
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  
  // Streaming/Loading States
  const [loading, setLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // History & Projects Lists
  const [historyItems, setHistoryItems] = useState<AIPromptHistoryItem[]>([]);
  const [projectsList, setProjectsList] = useState<{ id: string; title: string }[]>([]);

  // Load history & projects
  useEffect(() => {
    async function load() {
      try {
        const history = await aiHistoryService.getHistory(user?.id);
        setHistoryItems(history);
        
        const list = await projectService.getProjects(user?.id);
        setProjectsList(list.map(p => ({ id: p.id, title: p.title })));
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, [user]);

  // Execute Real AI Streaming Request
  const handleGenerate = async (overrideInput?: string) => {
    const textToSubmit = overrideInput || inputText;
    if (!textToSubmit.trim()) return;

    setLoading(true);
    setIsStreaming(true);
    setErrorMessage("");
    setOutputText("");

    try {
      const mode = WRITING_MODES.find(m => m.id === selectedModeId) || WRITING_MODES[0];
      const systemInstruction = promptManager.buildSystemInstruction(mode.id, tone, length);
      const userPrompt = promptManager.buildUserPrompt(textToSubmit);

      let textStream: ReadableStream<string>;

      if (provider === "openai") {
        textStream = await openAIService.generateTextStream(userPrompt, systemInstruction);
      } else {
        textStream = await geminiService.generateTextStream(userPrompt, systemInstruction);
      }

      // Read from stream
      const reader = textStream.getReader();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += value;
        // Format response in real-time
        setOutputText(responseFormatter.sanitize(accumulated));
      }

      // Save prompt history log
      const historyItem = await aiHistoryService.saveHistory({
        userId: user?.id,
        prompt: textToSubmit,
        output: accumulated,
        writingMode: mode.name,
        provider,
      });

      setHistoryItems(prev => [historyItem, ...prev]);

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Request timed out or API key is invalid. Please verify env configs.");
    } finally {
      setLoading(false);
      setIsStreaming(false);
    }
  };

  // Transfer output to Editor
  const handleSendToEditor = async (projectId: string | "new") => {
    if (!outputText) return;

    try {
      if (projectId === "new") {
        const rawTitle = inputText.trim().split(/\s+/).slice(0, 3).join(" ");
        const defaultTitle = `AI Assignment: ${rawTitle || "Draft"}`;
        
        const created = await projectService.createProject({
          title: defaultTitle,
          subject: "General Study",
          project_type: "Assignment",
        }, user?.id);

        await editorService.saveProjectPage(created.id, 1, outputText);
        router.push(`/editor?id=${created.id}`);
      } else {
        const existingPages = await editorService.getProjectPages(projectId);
        const theoryPage = existingPages.find(p => p.page_number === 1)?.content || "";
        const mergedText = theoryPage ? `${theoryPage}\n\n${outputText}` : outputText;
        
        await editorService.saveProjectPage(projectId, 1, mergedText);
        router.push(`/editor?id=${projectId}`);
      }
    } catch (err) {
      console.error("Failed to send content to editor:", err);
    }
  };

  // Delete history log item
  const handleDeleteHistory = async (id: string) => {
    try {
      await aiHistoryService.deleteHistoryItem(id);
      setHistoryItems(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Click history item to reload
  const handleLoadHistoryPrompt = (promptText: string) => {
    setInputText(promptText);
    handleGenerate(promptText);
  };

  return (
    <div className="h-full overflow-y-auto p-4 sm:p-8 space-y-6 text-slate-100 relative">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
              AI Writing Assistant
            </h1>
            <Sparkles className="h-4.5 w-4.5 text-blue-400 animate-pulse animate-bounce" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Configure LLM models, humanize raw texts, generate record drafts, or pre-populate study sheets interactively.
          </p>
        </div>

        {/* Provider Switcher */}
        <ProviderSelector selectedProvider={provider} onChange={setProvider} />
      </div>

      {/* Error Info banner */}
      {errorMessage && (
        <div className="p-4 bg-amber-500/10 border border-amber-550/20 rounded-2xl text-xs text-amber-400 flex items-start gap-2.5 max-w-4xl">
          <Info className="h-4.5 w-4.5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold block">AI Execution Exception</span>
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Main split dashboard view */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Area: Controls, settings, and histories (5 cols) */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* Writing Modes */}
          <div className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider font-bold text-slate-550 flex items-center gap-2">
              <Cpu className="h-4 w-4 text-blue-400" />
              <span>Select Writing Presets</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-3">
              {WRITING_MODES.map((mode) => (
                <WritingModeCard
                  key={mode.id}
                  mode={mode}
                  isSelected={selectedModeId === mode.id}
                  onSelect={() => setSelectedModeId(mode.id)}
                />
              ))}
            </div>
          </div>

          {/* Tone & Length Configurations */}
          <div className="bg-slate-900/35 border border-slate-905 rounded-3xl p-5 space-y-5">
            <ToneSelector selectedTone={tone} onChange={setTone} />
            <LengthSelector selectedLength={length} onChange={setLength} />
          </div>

          {/* History prompt logs */}
          <div className="space-y-4 pt-2 border-t border-slate-850/50">
            <h2 className="text-sm uppercase tracking-wider font-bold text-slate-550 flex items-center gap-2">
              <History className="h-4 w-4 text-blue-450" />
              <span>Recent Prompt History</span>
            </h2>

            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {historyItems.length > 0 ? (
                historyItems.map((item) => (
                  <PromptHistoryCard
                    key={item.id}
                    item={item}
                    onLoad={handleLoadHistoryPrompt}
                    onDelete={handleDeleteHistory}
                  />
                ))
              ) : (
                <div className="p-6 text-center border border-dashed border-slate-800 rounded-2xl text-slate-550 text-xs select-none">
                  No active logs. Generated prompts will record here.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Area: Workspace editors (8 cols) */}
        <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* Input Panel */}
          <AIEditor
            inputText={inputText}
            setInputText={setInputText}
            onSubmit={() => handleGenerate()}
            loading={loading}
          />

          {/* Output Panel */}
          <AIResponseCard
            outputText={outputText}
            onRegenerate={() => handleGenerate()}
            onSendToEditor={handleSendToEditor}
            projects={projectsList}
            loading={loading}
            isStreaming={isStreaming}
          />

        </div>

      </div>

    </div>
  );
}
