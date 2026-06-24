"use client";

import React, { useState, useEffect } from "react";
import { Mic, Sparkles, MessageSquareText, History, Info, Trash2, Clock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { VoiceMicInterface } from "@/components/VoiceMicInterface";
import { TranscriptionPanel } from "@/components/TranscriptionPanel";
import { VoiceGeneratedPanel } from "@/components/VoiceGeneratedPanel";
import { speechService, SpeechRecordingState } from "@/lib/services/speechService";
import { transcriptionService, VoiceGenerationResult } from "@/lib/services/transcriptionService";
import { voiceHistoryService, VoiceHistoryItem } from "@/lib/services/voiceHistoryService";
import { projectService } from "@/lib/services/projectService";
import { editorService } from "@/lib/services/editorService";

export default function VoiceAssignmentAssistant() {
  const { user } = useAuth();
  const router = useRouter();

  // Recording State
  const [recordingState, setRecordingState] = useState<SpeechRecordingState>({
    isRecording: false,
    duration: 0,
  });
  const [stopRecordingCallback, setStopRecordingCallback] = useState<(() => void) | null>(null);

  // Data states
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [generation, setGeneration] = useState<VoiceGenerationResult | null>(null);
  const [lastDuration, setLastDuration] = useState(0);

  // History & project listings
  const [historyItems, setHistoryItems] = useState<VoiceHistoryItem[]>([]);
  const [projectsList, setProjectsList] = useState<{ id: string; title: string }[]>([]);

  // Load history & projects on initialization
  useEffect(() => {
    async function loadData() {
      try {
        const history = await voiceHistoryService.getHistory(user?.id);
        setHistoryItems(history);

        const list = await projectService.getProjects(user?.id);
        setProjectsList(list.map((p) => ({ id: p.id, title: p.title })));
      } catch (err) {
        console.error("Failed to load voice page data:", err);
      }
    }
    loadData();
  }, [user]);

  // Handle Recording Actions
  const handleStartRecording = async () => {
    try {
      const stopFn = await speechService.startRecording((state) => {
        setRecordingState(state);
      });
      setStopRecordingCallback(() => stopFn);
      setTranscript("");
      setGeneration(null);
    } catch (err) {
      console.error("Failed to start voice recorder:", err);
    }
  };

  const handleStopRecording = async () => {
    if (!stopRecordingCallback) return;

    // Capture the final duration
    const finalDuration = recordingState.duration;
    setLastDuration(finalDuration);

    // Stop the timer
    stopRecordingCallback();
    setStopRecordingCallback(null);

    // Trigger Mock Transcription & Generation
    setLoading(true);
    try {
      const result = await transcriptionService.transcribeAudio();
      setTranscript(result.transcript);
      setGeneration(result.generation);

      // Save to voice history logs
      const historyItem = await voiceHistoryService.saveHistoryItem({
        userId: user?.id,
        transcript: result.transcript,
        duration: finalDuration || 12, // fallback if 0
      });
      setHistoryItems((prev) => [historyItem, ...prev]);
    } catch (err) {
      console.error("Transcription execution error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Re-run mock generation based on existing transcript
  const handleRegenerate = async () => {
    if (!transcript) return;
    setLoading(true);
    try {
      const result = await transcriptionService.transcribeAudio();
      setGeneration(result.generation);
    } catch (err) {
      console.error("Regeneration error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Handle transferring the formatted sections to editor page
  const handleSendToEditor = async (projectId: string | "new") => {
    if (!generation) return;

    // Construct full notebook text block from all generated tabs
    const mergedMarkdown = `
# Introduction
${generation.introduction}

# Theory
${generation.theory}

# Advantages
${generation.advantages}

# Applications
${generation.applications}

# Conclusion
${generation.conclusion}
    `.trim();

    try {
      if (projectId === "new") {
        const rawTitle = transcript.split(/\s+/).slice(0, 3).join(" ");
        const title = `Voice Assignment: ${rawTitle || "Audio Lecture"}`;

        const created = await projectService.createProject(
          {
            title,
            subject: "Lecture Notes",
            project_type: "Assignment",
          },
          user?.id
        );

        await editorService.saveProjectPage(created.id, 1, mergedMarkdown);
        router.push(`/editor?id=${created.id}`);
      } else {
        const existingPages = await editorService.getProjectPages(projectId);
        const theoryPage = existingPages.find((p) => p.page_number === 1)?.content || "";
        const mergedText = theoryPage ? `${theoryPage}\n\n${mergedMarkdown}` : mergedMarkdown;

        await editorService.saveProjectPage(projectId, 1, mergedText);
        router.push(`/editor?id=${projectId}`);
      }
    } catch (err) {
      console.error("Failed to send voice notes to project editor:", err);
    }
  };

  // Delete history log item
  const handleDeleteHistory = async (id: string) => {
    try {
      await voiceHistoryService.deleteHistoryItem(id);
      setHistoryItems((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining.toString().padStart(2, "0")}`;
  };

  return (
    <div className="h-full overflow-y-auto p-4 sm:p-8 space-y-6 text-slate-100 relative">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
              Voice-to-Assignment
            </h1>
            <Mic className="h-5 w-5 text-indigo-400 animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Dictate technical lectures or upload study audio to instantly generate beautifully formatted, multi-page record sheets.
          </p>
        </div>
      </div>

      {/* Split Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Recording UI & History logs */}
        <div className="xl:col-span-5 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6">
            <VoiceMicInterface
              isRecording={recordingState.isRecording}
              duration={recordingState.duration}
              onStart={handleStartRecording}
              onStop={handleStopRecording}
              loading={loading}
            />

            <TranscriptionPanel
              transcript={transcript}
              loading={loading}
            />
          </div>

          {/* Prompt History list */}
          <div className="space-y-4 pt-2 border-t border-slate-850/50">
            <h2 className="text-sm uppercase tracking-wider font-bold text-slate-550 flex items-center gap-2 select-none">
              <History className="h-4 w-4 text-indigo-455" />
              <span>Voice Recording Logs</span>
            </h2>

            <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1">
              {historyItems.length > 0 ? (
                historyItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-slate-900/20 border border-slate-900 rounded-2xl flex items-start justify-between gap-3 group transition-all hover:border-slate-850 hover:bg-slate-900/30"
                  >
                    <div className="space-y-2 min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-300 truncate">
                        "{item.transcript}"
                      </p>
                      <div className="flex items-center gap-3 text-[10px] text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDuration(item.duration)}
                        </span>
                        <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteHistory(item.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-rose-500/10 text-slate-500 hover:text-rose-455 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center border border-dashed border-slate-800 rounded-2xl text-slate-550 text-xs select-none">
                  No recordings cached. Start talking to log transcripts.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Side: Tabbed Structured Page Block */}
        <div className="xl:col-span-7">
          <VoiceGeneratedPanel
            generation={generation}
            loading={loading}
            onRegenerate={handleRegenerate}
            onSendToEditor={handleSendToEditor}
            projects={projectsList}
          />
        </div>

      </div>

    </div>
  );
}
