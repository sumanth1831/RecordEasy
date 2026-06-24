"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User } from "@/lib/supabase";
import { authService } from "@/lib/services/authService";
import { useRouter, usePathname } from "next/navigation";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PUBLIC_PATHS = ["/", "/login", "/signup"];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    async function initSession() {
      try {
        const { data } = await authService.getSession();
        if (data?.session?.user) {
          setUser(data.session.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Error loading session:", err);
      } finally {
        setLoading(false);
      }
    }
    initSession();
  }, []);

  // Simple route guard protection
  useEffect(() => {
    if (loading) return;

    const isPublicPath = PUBLIC_PATHS.includes(pathname);
    if (!user && !isPublicPath) {
      router.push("/login");
    } else if (user && (pathname === "/login" || pathname === "/signup")) {
      router.push("/dashboard");
    }
  }, [user, loading, pathname, router]);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    const { data, error } = await authService.signIn(email, password);
    if (!error && data?.session?.user) {
      setUser(data.session.user);
      router.push("/dashboard");
    }
    setLoading(false);
    return { error };
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    setLoading(true);
    const { data, error } = await authService.signUp(email, password, fullName);
    if (!error && data?.user) {
      setUser(data.user);
      router.push("/dashboard");
    }
    setLoading(false);
    return { error };
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    const { data, error } = await authService.signInWithGoogle();
    if (!error && data?.url) {
      // For mock redirection, update state directly. For real redirects, browser takes over.
      const sessionData = await authService.getSession();
      if (sessionData.data?.session?.user) {
        setUser(sessionData.data.session.user);
      }
      router.push(data.url);
    }
    setLoading(false);
  };

  const resetPassword = async (email: string) => {
    setLoading(true);
    const { error } = await authService.sendPasswordResetEmail(email);
    setLoading(false);
    return { error };
  };

  const signOut = async () => {
    setLoading(true);
    await authService.signOut();
    setUser(null);
    setLoading(false);
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, signInWithGoogle, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
