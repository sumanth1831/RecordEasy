"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught runtime exception caught by boundary:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[400px] flex items-center justify-center p-8 text-center select-none">
          <div className="bg-slate-900/35 border border-slate-905 p-8 rounded-3xl max-w-md space-y-6 flex flex-col items-center">
            <div className="h-14 w-14 rounded-full bg-rose-500/10 text-rose-455 border border-rose-500/15 flex items-center justify-center">
              <AlertCircle className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-black text-white">Application Exception Caught</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                An unexpected execution anomaly interrupted this view. Please try reloading the panel layout.
              </p>
              {this.state.error && (
                <pre className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl text-[10px] text-rose-400 font-mono text-left max-w-full overflow-x-auto whitespace-pre-wrap">
                  {this.state.error.message}
                </pre>
              )}
            </div>

            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="py-2.5 px-4 bg-slate-950 border border-slate-850 hover:bg-slate-900 text-xs font-bold text-slate-350 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 active:scale-[0.98]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
