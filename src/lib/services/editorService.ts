import { supabaseClient, isSupabaseConfigured } from "../supabase";

export interface DBPage {
  id?: string;
  project_id: string;
  page_number: number;
  content: string;
  created_at?: string;
}

export const editorService = {
  // Load pages for a project
  async getProjectPages(projectId: string): Promise<DBPage[]> {
    if (isSupabaseConfigured) {
      const { data, error } = await supabaseClient
        .from("pages")
        .select("*")
        .eq("project_id", projectId)
        .order("page_number", { ascending: true });

      if (!error && data) return data;
    }

    // LocalStorage fallback
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(`recordeasy_project_pages_${projectId}`);
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  },

  // Save/Autosave page contents
  async saveProjectPage(projectId: string, pageNumber: number, content: string): Promise<void> {
    if (isSupabaseConfigured) {
      // Upsert page row based on projectId + pageNumber
      await supabaseClient
        .from("pages")
        .upsert({
          project_id: projectId,
          page_number: pageNumber,
          content,
        }, {
          onConflict: "project_id,page_number"
        });
    }

    // Local storage fallback for editor redundancy
    if (typeof window !== "undefined") {
      const storedKey = `recordeasy_project_pages_${projectId}`;
      const stored = localStorage.getItem(storedKey);
      const list: DBPage[] = stored ? JSON.parse(stored) : [];
      
      const exists = list.some((p) => p.page_number === pageNumber);
      let updated: DBPage[];
      if (exists) {
        updated = list.map((p) => p.page_number === pageNumber ? { ...p, content } : p);
      } else {
        updated = [...list, { project_id: projectId, page_number: pageNumber, content }];
      }
      
      localStorage.setItem(storedKey, JSON.stringify(updated));
    }
  },
};
