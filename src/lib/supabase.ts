import { createClient } from "@supabase/supabase-js";

// Load Environment Variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// We export a boolean check for conditional runtime routing
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Initialize real Supabase client (fallback to blank strings to prevent crashes on compile)
export const supabaseClient = createClient(
  supabaseUrl || "https://placeholder-url.supabase.co",
  supabaseAnonKey || "placeholder-key"
);

// Client side storage keys for mock fallback
const USERS_KEY = "recordeasy_users";
const SESSION_KEY = "recordeasy_session";
const PROJECTS_KEY = "recordeasy_projects";
const EXPORTS_KEY = "recordeasy_export_history";

export interface User {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
}

export interface Session {
  user: User;
  access_token: string;
}

// Helper to get local data
const getLocalStorage = (key: string) => {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

const setLocalStorage = (key: string, value: any) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
};

// Elegant mock service to simulate Supabase functions
export const supabaseMock = {
  auth: {
    signUp: async ({ email, password, options }: any) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const users = getLocalStorage(USERS_KEY) || [];
      const userExists = users.some((u: any) => u.email === email);

      if (userExists) {
        return { data: { user: null }, error: { message: "User already exists." } };
      }

      const newUser: User = {
        id: Math.random().toString(36).substring(2, 11),
        email,
        user_metadata: {
          full_name: options?.data?.full_name || email.split("@")[0],
          avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(email)}`,
        },
      };

      users.push({ ...newUser, password });
      setLocalStorage(USERS_KEY, users);

      const session: Session = {
        user: newUser,
        access_token: "mock-jwt-token-" + newUser.id,
      };
      setLocalStorage(SESSION_KEY, session);

      return { data: { user: newUser, session }, error: null };
    },

    signInWithPassword: async ({ email, password }: any) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const users = getLocalStorage(USERS_KEY) || [];
      const user = users.find((u: any) => u.email === email && u.password === password);

      if (!user) {
        return { data: { session: null }, error: { message: "Invalid email or password." } };
      }

      const cleanUser: User = {
        id: user.id,
        email: user.email,
        user_metadata: user.user_metadata,
      };

      const session: Session = {
        user: cleanUser,
        access_token: "mock-jwt-token-" + user.id,
      };
      setLocalStorage(SESSION_KEY, session);

      return { data: { session, user: cleanUser }, error: null };
    },

    signInWithOAuth: async ({ provider }: any) => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      const mockEmail = `${provider}-user@recordeasy.com`;
      const newUser: User = {
        id: Math.random().toString(36).substring(2, 11),
        email: mockEmail,
        user_metadata: {
          full_name: `${provider.charAt(0).toUpperCase() + provider.slice(1)} Member`,
          avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(mockEmail)}`,
        },
      };

      const session: Session = {
        user: newUser,
        access_token: "mock-oauth-jwt-" + newUser.id,
      };
      setLocalStorage(SESSION_KEY, session);
      return { data: { url: "/dashboard" }, error: null };
    },

    signOut: async () => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      if (typeof window !== "undefined") {
        localStorage.removeItem(SESSION_KEY);
      }
      return { error: null };
    },

    resetPasswordForEmail: async (email: string) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { data: {}, error: null };
    },

    getSession: async () => {
      const session = getLocalStorage(SESSION_KEY);
      return { data: { session }, error: null };
    },

    getUser: async () => {
      const session = getLocalStorage(SESSION_KEY);
      return { data: { user: session?.user || null }, error: null };
    },
  },
};
