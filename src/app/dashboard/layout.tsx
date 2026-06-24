"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Palette, 
  Settings, 
  LogOut, 
  Sparkles,
  BookOpen,
  Layout,
  Menu,
  X,
  Mic,
  FileSearch,
  Workflow
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const username = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User";

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "My Projects", href: "/dashboard/projects", icon: BookOpen },
    { name: "Templates", href: "/dashboard/templates", icon: Layout },
    { name: "Handwriting Styles", href: "/dashboard/styles", icon: Palette },
    { name: "AI Assistant", href: "/dashboard/ai", icon: Sparkles },
    { name: "Voice Note", href: "/dashboard/voice", icon: Mic },
    { name: "Template OCR", href: "/dashboard/recognition", icon: FileSearch },
    { name: "Diagrams", href: "/dashboard/diagrams", icon: Workflow },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-slate-900/40 border-r border-slate-900 flex flex-col justify-between hidden md:flex shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/10">
              <span className="font-handwriting-caveat text-white text-xl font-bold">R</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">RecordEasy</span>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold border transition-all ${
                    isActive 
                      ? "bg-blue-600/10 text-blue-400 border-blue-500/15" 
                      : "hover:bg-slate-900 hover:text-white border-transparent text-slate-400"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-6 border-t border-slate-900 space-y-4">
          <div className="bg-gradient-to-br from-blue-600/10 to-indigo-600/10 border border-blue-500/20 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles className="h-4 w-4 text-blue-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Pro Access</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal mb-3">
              Unlock unlimited notebook projects and clean PDF exports.
            </p>
            <Link 
              href="/dashboard/settings"
              className="block w-full text-center py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-colors"
            >
              Upgrade
            </Link>
          </div>

          {/* User Profile Card */}
          <div className="flex items-center gap-3 p-3 bg-slate-950/60 border border-slate-900 rounded-2xl">
            <img 
              src={user?.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(user?.email || "user")}`}
              alt="Avatar"
              className="h-9 w-9 rounded-full bg-slate-800 object-cover border border-slate-700"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-white truncate">{username}</h4>
              <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>

          <button 
            onClick={() => signOut()}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-rose-500/10 hover:text-rose-400 text-slate-500 text-sm font-medium transition-all cursor-pointer"
          >
            <LogOut className="h-4.5 w-4.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="h-16 border-b border-slate-900 bg-slate-950/50 backdrop-blur-md px-6 flex items-center justify-between md:hidden z-30">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-blue-500 flex items-center justify-center">
            <span className="font-handwriting-caveat text-white text-lg font-bold">R</span>
          </div>
          <span className="text-md font-bold text-white">RecordEasy</span>
        </div>

        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-slate-400 hover:text-white rounded-lg"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed inset-0 top-16 bg-slate-950 z-20 p-6 flex flex-col justify-between border-t border-slate-900 md:hidden"
          >
            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold border ${
                      isActive 
                        ? "bg-blue-600/10 text-blue-400 border-blue-500/15" 
                        : "hover:bg-slate-900 hover:text-white border-transparent text-slate-400"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <button 
              onClick={() => { signOut(); setMobileOpen(false); }}
              className="w-full flex items-center justify-center gap-3 px-4 py-3.5 bg-rose-500/10 text-rose-400 rounded-xl text-sm font-bold cursor-pointer"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Workspace Area */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Desktop Header */}
        <header className="h-16 border-b border-slate-900 bg-slate-950/50 backdrop-blur-md px-8 flex items-center justify-between hidden md:flex z-10 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-400">Hello, {username} 👋</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/create"
              className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 transition-all hover:scale-[1.01] active:scale-[0.99]"
            >
              New Project
            </Link>
            <img 
              src={user?.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(user?.email || "user")}`}
              alt="Avatar"
              className="h-8 w-8 rounded-full bg-slate-800 object-cover border border-slate-700 hidden md:block"
            />
          </div>
        </header>

        {/* Dynamic page content */}
        <div className="flex-grow overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
