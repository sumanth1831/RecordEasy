"use client";

export interface AnalyticsEvent {
  eventName: string;
  params?: Record<string, any>;
  timestamp: string;
}

const STORAGE_KEY = "recordeasy_analytics_logs";

export const analyticsService = {
  track(eventName: string, params?: Record<string, any>): void {
    if (typeof window === "undefined") return;

    const event: AnalyticsEvent = {
      eventName,
      params,
      timestamp: new Date().toISOString(),
    };

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const list = stored ? JSON.parse(stored) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([event, ...list].slice(0, 200)));
      console.log(`[Analytics] Event logged: ${eventName}`, params);
    } catch (err) {
      console.error("Failed to write analytics log:", err);
    }
  },

  getHistory(): AnalyticsEvent[] {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      return [];
    }
  }
};
