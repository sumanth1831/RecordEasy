import { supabaseClient, isSupabaseConfigured } from "../supabase";

export interface DBExport {
  id: string;
  project_id: string;
  pdf_url: string;
  page_count: number;
  created_at: string;
}

const HISTORY_KEY = "recordeasy_export_history";

export const exportService = {
  // Get history
  async getExportHistory(projectId?: string): Promise<DBExport[]> {
    if (isSupabaseConfigured && projectId) {
      const { data, error } = await supabaseClient
        .from("exports")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false });

      if (!error && data) return data;
    }

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(HISTORY_KEY);
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  },

  // Save new export record
  async createExportRecord(projectId: string, pdfUrl: string, pageCount: number): Promise<DBExport> {
    const newRecord: DBExport = {
      id: isSupabaseConfigured ? undefined as any : Math.random().toString(36).substring(2, 11),
      project_id: projectId,
      pdf_url: pdfUrl,
      page_count: pageCount,
      created_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseClient
        .from("exports")
        .insert({
          project_id: projectId,
          pdf_url: pdfUrl,
          page_count: pageCount,
        })
        .select()
        .single();

      if (!error && data) return data;
    }

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(HISTORY_KEY);
      const list = stored ? JSON.parse(stored) : [];
      localStorage.setItem(HISTORY_KEY, JSON.stringify([newRecord, ...list]));
    }
    return newRecord;
  },

  // Delete export
  async deleteExportRecord(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      await supabaseClient.from("exports").delete().eq("id", id);
    }

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(HISTORY_KEY);
      if (stored) {
        const list: DBExport[] = JSON.parse(stored);
        const updated = list.filter((item) => item.id !== id);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      }
    }
  },
};
