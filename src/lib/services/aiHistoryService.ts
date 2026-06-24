import { AIPromptHistoryItem } from "@/components/PromptHistoryCard";

const HISTORY_KEY = "recordeasy_prompt_history";

export const aiHistoryService = {
  async getHistory(userId?: string): Promise<AIPromptHistoryItem[]> {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(HISTORY_KEY);
      const list = stored ? JSON.parse(stored) : [];
      if (userId) {
        return list.filter((item: any) => item.userId === userId || !item.userId);
      }
      return list;
    }
    return [];
  },

  async saveHistory(item: {
    userId?: string;
    prompt: string;
    output: string;
    writingMode: string;
    provider: string;
  }): Promise<AIPromptHistoryItem> {
    const newItem: AIPromptHistoryItem = {
      id: Math.random().toString(36).substring(2, 11),
      userId: item.userId,
      prompt: item.prompt,
      output: item.output,
      writingMode: item.writingMode,
      provider: item.provider,
      timestamp: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(HISTORY_KEY);
      const list = stored ? JSON.parse(stored) : [];
      const updated = [newItem, ...list];
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    }

    return newItem;
  },

  async deleteHistoryItem(id: string): Promise<void> {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(HISTORY_KEY);
      if (stored) {
        const list: AIPromptHistoryItem[] = JSON.parse(stored);
        const updated = list.filter((item) => item.id !== id);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      }
    }
  }
};
