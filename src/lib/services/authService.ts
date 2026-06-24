import { supabaseClient, supabaseMock, isSupabaseConfigured } from "../supabase";

export const authService = {
  async signUp(email: string, password: string, fullName: string) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(email)}`,
          },
        },
      });
      return { data, error };
    } else {
      return supabaseMock.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });
    }
  },

  async signIn(email: string, password: string) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
      });
      return { data, error };
    } else {
      return supabaseMock.auth.signInWithPassword({ email, password });
    }
  },

  async signInWithGoogle() {
    if (isSupabaseConfigured) {
      const { data, error } = await supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin + "/dashboard" },
      });
      return { data, error };
    } else {
      return supabaseMock.auth.signInWithOAuth({ provider: "google" });
    }
  },

  async signOut() {
    if (isSupabaseConfigured) {
      const { error } = await supabaseClient.auth.signOut();
      return { error };
    } else {
      return supabaseMock.auth.signOut();
    }
  },

  async getSession() {
    if (isSupabaseConfigured) {
      const { data, error } = await supabaseClient.auth.getSession();
      return { data, error };
    } else {
      return supabaseMock.auth.getSession();
    }
  },

  async sendPasswordResetEmail(email: string) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + "/login?reset=true",
      });
      return { data, error };
    } else {
      return supabaseMock.auth.resetPasswordForEmail(email);
    }
  },
};
