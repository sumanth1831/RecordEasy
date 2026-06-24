export interface VoiceHistoryItem {
  id: string;
  userId?: string;
  transcript: string;
  timestamp: string;
  duration: number;
}

const STORAGE_KEY = "recordeasy_voice_history";

export const voiceHistoryService = {
  async getHistory(userId?: string): Promise<VoiceHistoryItem[]> {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      const list = stored ? JSON.parse(stored) : [];
      if (userId) {
        return list.filter((item: any) => item.userId === userId || !item.userId);
      }
      return list;
    }
    return [];
  },

  async saveHistoryItem(item: {
    userId?: string;
    transcript: string;
    duration: number;
  }): Promise<VoiceHistoryItem> {
    const newItem: VoiceHistoryItem = {
      id: Math.random().toString(36).substring(2, 11),
      userId: item.userId,
      transcript: item.transcript,
      duration: item.duration,
      timestamp: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      const list = stored ? JSON.parse(stored) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newItem, ...list]));
    }

    return newItem;
  },

  async deleteHistoryItem(id: string): Promise<void> {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const list: VoiceHistoryItem[] = JSON.parse(stored);
        const updated = list.filter((i) => i.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      }
    }
  }
};
