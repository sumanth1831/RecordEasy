"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, BookOpen, Sparkles, ChevronRight, UploadCloud, Info } from "lucide-react";
import { projectService } from "@/lib/services/projectService";
import { useAuth } from "@/context/AuthContext";


export default function CreateProject() {
  const router = useRouter();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("C Programming");
  const [projectType, setProjectType] = useState("Assignment");
  const [showUploadModal, setShowUploadModal] = useState(false);

  const subjects = [
    "C Programming",
    "Python",
    "Java",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "AI & ML"
  ];

  const projectTypes = [
    { id: "Assignment", name: "Assignment", desc: "For homeworks and submissions" },
    { id: "Lab Record", name: "Lab Record", desc: "For laboratory logs and codes" },
    { id: "Notes", name: "Notes", desc: "For standard study sheets" },
  ];

  const handleStartBlank = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const created = await projectService.createProject({
        title: title.trim(),
        subject,
        project_type: projectType,
      }, user?.id);

      router.push(`/editor?id=${created.id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-2xl w-full mx-auto relative z-10 space-y-8">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </Link>
          <h1 className="mt-4 text-3xl font-extrabold text-white">Create New Assignment</h1>
          <p className="mt-1 text-sm text-slate-400">Configure your parameters to generate a handwritten notepad draft.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/60 border border-slate-900 p-8 rounded-3xl backdrop-blur-xl shadow-xl shadow-black/20"
        >
          <form onSubmit={handleStartBlank} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Project Name
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Memory Management Lab, Dijkstra Assignment..."
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl py-3.5 px-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600 font-medium"
                required
                maxLength={60}
              />
            </div>

            {/* Subject Dropdown & Project Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Select Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 px-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500 font-semibold cursor-pointer"
                >
                  {subjects.map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Project Type
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 px-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500 font-semibold cursor-pointer"
                >
                  {projectTypes.map((type) => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Button Layout Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <button
                type="submit"
                className="py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-500/10 active:scale-[0.99] transition-all"
              >
                Start Blank <ChevronRight className="h-4.5 w-4.5" />
              </button>

              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
              >
                <UploadCloud className="h-4.5 w-4.5" /> Upload PDF Template
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* PDF Upload Coming Soon Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-850 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl text-center"
            >
              <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 mx-auto">
                <Info className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Feature Coming Soon!</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Uploading assignment PDF templates to auto-convert them into handwritten layouts is currently in development and will be released in an upcoming AI expansion pack.
                </p>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Got it
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
