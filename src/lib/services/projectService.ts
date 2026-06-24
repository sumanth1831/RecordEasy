import { supabaseClient, isSupabaseConfigured } from "../supabase";

export interface DBProject {
  id: string;
  user_id?: string;
  title: string;
  subject?: string;
  project_type?: string;
  created_at: string;
  updated_at: string;
  // Local storage mapping extensions
  content?: string;
  style?: string;
  template?: string;
  inkColor?: string;
  theory?: string;
  code?: string;
  algorithm?: string;
  conclusion?: string;
  output?: string;
}

const LOCAL_STORAGE_KEY = "recordeasy_projects";

export const projectService = {
  // Get all projects
  async getProjects(userId?: string): Promise<DBProject[]> {
    if (isSupabaseConfigured && userId) {
      const { data, error } = await supabaseClient
        .from("projects")
        .select("*")
        .eq("user_id", userId)
        .order("updated_at", { ascending: false });

      if (!error && data) return data;
    }

    // LocalStorage Fallback
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  },

  // Create Project
  async createProject(project: Partial<DBProject>, userId?: string): Promise<DBProject> {
    const newProj: DBProject = {
      id: isSupabaseConfigured ? undefined as any : Math.random().toString(36).substring(2, 11),
      user_id: userId,
      title: project.title || "Untitled Project",
      subject: project.subject || "General",
      project_type: project.project_type || "Notes",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      content: "",
      style: "font-handwriting-architects",
      template: "paper-ruled",
      inkColor: "text-blue-700",
    };

    if (isSupabaseConfigured && userId) {
      const { data, error } = await supabaseClient
        .from("projects")
        .insert({
          user_id: userId,
          title: newProj.title,
          subject: newProj.subject,
          project_type: newProj.project_type,
        })
        .select()
        .single();

      if (!error && data) return data;
    }

    // Local fallback
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      const list = stored ? JSON.parse(stored) : [];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([newProj, ...list]));
    }
    return newProj;
  },

  // Update Project
  async updateProject(id: string, updates: Partial<DBProject>): Promise<void> {
    if (isSupabaseConfigured) {
      await supabaseClient
        .from("projects")
        .update({
          title: updates.title,
          subject: updates.subject,
          project_type: updates.project_type,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id);
    }

    // Always update local storage for redundancy / editor pages caching
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const list: DBProject[] = JSON.parse(stored);
        const updated = list.map((proj) =>
          proj.id === id ? { ...proj, ...updates, updated_at: new Date().toISOString() } : proj
        );
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      }
    }
  },

  // Delete Project
  async deleteProject(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      await supabaseClient.from("projects").delete().eq("id", id);
    }

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const list: DBProject[] = JSON.parse(stored);
        const updated = list.filter((p) => p.id !== id);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      }
    }
  },

  // Duplicate Project
  async duplicateProject(project: DBProject, userId?: string): Promise<DBProject> {
    const dup: DBProject = {
      ...project,
      id: isSupabaseConfigured ? undefined as any : Math.random().toString(36).substring(2, 11),
      title: `${project.title} (Copy)`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured && userId) {
      const { data, error } = await supabaseClient
        .from("projects")
        .insert({
          user_id: userId,
          title: dup.title,
          subject: dup.subject,
          project_type: dup.project_type,
        })
        .select()
        .single();

      if (!error && data) {
        // Copy pages as well if configured
        return data;
      }
    }

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      const list = stored ? JSON.parse(stored) : [];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([dup, ...list]));
    }
    return dup;
  },
};
