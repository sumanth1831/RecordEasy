"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export type ToastType = "success" | "warning" | "error" | "info";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message }]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}

      {/* Floating notification deck */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2.5 max-w-sm w-full select-none pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            let Icon = Info;
            let themeClass = "bg-slate-950 border-slate-900 text-slate-200";

            if (toast.type === "success") {
              Icon = CheckCircle2;
              themeClass = "bg-slate-950 border-emerald-950 text-emerald-400";
            } else if (toast.type === "warning") {
              Icon = AlertTriangle;
              themeClass = "bg-slate-950 border-amber-950 text-amber-400";
            } else if (toast.type === "error") {
              Icon = XCircle;
              themeClass = "bg-slate-950 border-rose-950/80 text-rose-455";
            }

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
                className={`p-3.5 border rounded-2xl flex items-start gap-2.5 shadow-2xl backdrop-blur-md pointer-events-auto ${themeClass}`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <p className="text-xs font-semibold leading-relaxed flex-grow">{toast.message}</p>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="p-0.5 hover:bg-slate-900 rounded text-slate-500 hover:text-white transition-all cursor-pointer shrink-0"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
