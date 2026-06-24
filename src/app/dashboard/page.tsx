"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  Copy, 
  BookOpen, 
  Calendar,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award
} from "lucide-react";

import { projectService } from "@/lib/services/projectService";

interface Project {
  id: string;
  title: string;
  subject?: string;
  status?: string;
  content: string;
  style: string;
  template: string;
  inkColor: string;
  updatedAt: string;
}

const DEFAULT_PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Quantum Physics Assignment 3",
    subject: "Physics",
    status: "In Progress",
    content: "Quantum tunneling is a quantum mechanical phenomenon where a subatomic particle passes through a potential barrier that it cannot surmount classically. This is of central importance to nuclear fusion, semiconductor devices, and scanning tunneling microscopy...",
    style: "font-handwriting-caveat",
    template: "paper-ruled",
    inkColor: "text-blue-700",
    updatedAt: "2026-06-23T14:30:00.000Z",
  },
  {
    id: "p2",
    title: "Intro to Algorithms - Lecture Notes",
    subject: "Computer Science",
    status: "Completed",
    content: "Dijkstra's Algorithm solves the single-source shortest path problem on a weighted, directed graph G=(V,E) for which all edge weights are non-negative. It maintains a set S of vertices whose final shortest-path weights from the source s have already been determined...",
    style: "font-handwriting-playpen",
    template: "paper-grid",
    inkColor: "text-slate-900",
    updatedAt: "2026-06-22T09:15:00.000Z",
  },
  {
    id: "p3",
    title: "English Essay Draft",
    subject: "English Literature",
    status: "Draft",
    content: "The concept of identity in Shakespeare's Hamlet is fluid and constantly contested. Through Soliloquies, Hamlet explores the duality of action vs inaction, exposing the tension between personal conscience and societal expectations in Elizabethan Denmark...",
    style: "font-handwriting-shadows",
    template: "paper-legal",
    inkColor: "text-indigo-900",
    updatedAt: "2026-06-21T18:45:00.000Z",
  }
];

export default function Dashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const username = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User";

  useEffect(() => {
    async function load() {
      try {
        const list = await projectService.getProjects(user?.id);
        if (list.length === 0 && typeof window !== "undefined" && !localStorage.getItem("recordeasy_projects")) {
          // prefill default projects on first load
          localStorage.setItem("recordeasy_projects", JSON.stringify(DEFAULT_PROJECTS));
          setProjects(DEFAULT_PROJECTS as any);
        } else {
          setProjects(list as any);
        }
      } catch (err) {
        console.error("Error loading projects:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      await projectService.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDuplicate = async (projectToDup: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      const duplicated = await projectService.duplicateProject(projectToDup as any, user?.id);
      setProjects((prev) => [duplicated as any, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.subject && p.subject.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Recent 3 projects
  const recentProjects = filteredProjects.slice(0, 3);

  return (
    <div className="h-full overflow-y-auto p-6 sm:p-8 space-y-8 text-slate-100">
      {/* Welcome & Banner section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            Hello, {username} 👋
          </h1>
          <p className="text-sm text-slate-400 mt-1">Here is what is happening with your handwritten assignments today.</p>
        </div>

        <Link
          href="/create"
          className="px-5 py-3 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-2xl flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/10 transition-all hover:scale-[1.01]"
        >
          <Plus className="h-5 w-5" />
          Create New Project
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-slate-900/30 border border-slate-900/60 p-6 rounded-3xl flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Notebooks</span>
            <span className="text-2xl font-black text-white">{projects.length} files</span>
          </div>
        </div>

        <div className="bg-slate-900/30 border border-slate-900/60 p-6 rounded-3xl flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Ink Styles</span>
            <span className="text-2xl font-black text-white">6 Premium</span>
          </div>
        </div>

        <div className="bg-slate-900/30 border border-slate-900/60 p-6 rounded-3xl flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">SaaS Plan</span>
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-1 mt-1">
              Pro Account
            </span>
          </div>
        </div>
      </div>

      {/* Search and Recent Projects Section */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Recent Projects
          </h2>

          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
              <Search className="h-4.5 w-4.5" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search recent files..."
              className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600 font-sans"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-slate-500">Loading recent notebooks...</div>
        ) : recentProjects.length === 0 ? (
          <div className="border border-slate-900 bg-slate-900/10 rounded-3xl p-12 text-center space-y-4">
            <BookOpen className="h-10 w-10 text-slate-700 mx-auto" />
            <h3 className="text-md font-bold text-slate-300">No project files matches your search</h3>
            <p className="text-slate-500 text-xs max-w-sm mx-auto">
              Try search keywords or initialize a new study guide canvas.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {recentProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => router.push(`/editor?id=${project.id}`)}
                  className="bg-slate-900/30 hover:bg-slate-900/50 border border-slate-900 hover:border-slate-800/80 rounded-3xl p-5 flex flex-col justify-between shadow-md transition-all group cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-slate-200 group-hover:text-white line-clamp-1 transition-colors">
                        {project.title}
                      </h3>
                      {project.status && (
                        <span className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border shrink-0 ${
                          project.status === "Completed" 
                            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                            : project.status === "In Progress"
                            ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                            : "bg-slate-500/10 border-slate-500/20 text-slate-400"
                        }`}>
                          {project.status}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <span className="text-[10px] text-blue-400 font-semibold px-2 py-0.5 bg-blue-500/5 border border-blue-500/10 rounded-md">
                        {project.subject || "General Assignment"}
                      </span>
                    </div>

                    <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed">
                      {project.content || "Ready for some handwritten text notes..."}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-900/80 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5 text-[11px]">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </span>

                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={(e) => handleDuplicate(project, e)}
                        className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all"
                        title="Duplicate Notebook"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => handleDelete(project.id, e)}
                        className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                        title="Delete Notebook"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <Link
            href="/dashboard/projects"
            className="text-sm font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
          >
            View All Projects ({projects.length}) <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
