"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { 
  CreditCard,
  User,
  Bell,
  CheckCircle
} from "lucide-react";

export default function SettingsPage() {
  const { user } = useAuth();
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || user?.email?.split("@")[0] || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus("saved");
    setTimeout(() => setSaveStatus("idle"), 2500);
  };

  return (
    <div className="h-full overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-100 max-w-4xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-white">System Settings</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">Configure profile configurations, default ink properties, and subscription plans.</p>
      </div>

      <div className="space-y-6">
        {/* Account Card */}
        <div className="bg-slate-900/30 border border-slate-900 rounded-3xl p-6 space-y-4">
          <h2 className="text-md font-bold text-slate-200 flex items-center gap-2">
            <User className="h-5 w-5 text-blue-500" /> Account Profile
          </h2>
          
          <form onSubmit={handleProfileSave} className="space-y-4 max-w-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5 font-semibold">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs sm:text-sm text-slate-300 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5 font-semibold">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs sm:text-sm text-slate-300 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all"
              >
                Save Profile Changes
              </button>
              {saveStatus === "saved" && (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" /> Profile updated.
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Membership/Billing Card */}
        <div className="bg-slate-900/30 border border-slate-900 rounded-3xl p-6 space-y-4">
          <h2 className="text-md font-bold text-slate-200 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-indigo-500" /> Subscription Plan
          </h2>

          <div className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border border-blue-500/20 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">Pro Pass Membership</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                  Active
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Unlimited handwritings, no PDF watermarks, and access to all 6 premium vector styles.
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-lg font-extrabold text-white block">$4.99 / mo</span>
              <span className="text-[10px] text-slate-505">Renews on July 23, 2026</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="px-3.5 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-300">
              Manage Billing
            </button>
            <button className="px-3.5 py-2 hover:bg-rose-500/10 text-rose-400 rounded-xl text-xs font-semibold">
              Cancel Subscription
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-slate-900/30 border border-slate-900 rounded-3xl p-6 space-y-4">
          <h2 className="text-md font-bold text-slate-200 flex items-center gap-2">
            <Bell className="h-5 w-5 text-sky-500" /> Preferences
          </h2>

          <div className="space-y-3 max-w-lg">
            <div className="flex justify-between items-center py-2 border-b border-slate-900">
              <div>
                <span className="text-xs font-bold text-slate-300 block">Default Ink Color</span>
                <span className="text-[10px] text-slate-500">Preset color for new assignment pads.</span>
              </div>
              <select className="bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 text-xs text-slate-300 focus:outline-none">
                <option>Royal Blue (Gel)</option>
                <option>Classic Black (Ballpoint)</option>
                <option>Navy Ink</option>
              </select>
            </div>

            <div className="flex justify-between items-center py-2">
              <div>
                <span className="text-xs font-bold text-slate-300 block">Notify on Export Completion</span>
                <span className="text-[10px] text-slate-500">Play a subtle alert tone when document builds finish.</span>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-blue-500 bg-slate-950 border-slate-800 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
