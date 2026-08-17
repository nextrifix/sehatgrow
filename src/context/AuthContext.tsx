'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../utils/supabase/client';
import { Profile } from '../types/database.types';

interface AuthContextType {
  user: Profile | null;
  role: 'admin' | 'seller' | 'customer' | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string, fullName: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [role, setRole] = useState<'admin' | 'seller' | 'customer' | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfileAndRole = async (userId: string) => {
    try {
      const { data: profile, error: profileErr } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (profileErr || !profile) {
        console.error('Profile fetch failed:', profileErr);
        return;
      }

      const { data: userRole, error: roleErr } = await supabase
        .from('user_roles')
        .select('roles(name)')
        .eq('user_id', userId)
        .single();

      setUser(profile as Profile);
      setRole((userRole as any)?.roles?.name || 'customer');
    } catch (err) {
      console.error('Error fetching user context:', err);
    }
  };

  useEffect(() => {
    async function loadSession() {
      if (isSupabaseConfigured) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            await fetchProfileAndRole(session.user.id);
          } else {
            setUser(null);
            setRole(null);
          }
        } catch (e) {
          console.error('Supabase session load failed:', e);
        }
      }
      setLoading(false);
    }

    loadSession();

    // Listen to Auth State changes
    let authListener: any = null;
    if (isSupabaseConfigured) {
      const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
          await fetchProfileAndRole(session.user.id);
        } else {
          setUser(null);
          setRole(null);
        }
        setLoading(false);
      });
      authListener = data.subscription;
    }

    return () => {
      if (authListener) authListener.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    if (!isSupabaseConfigured) {
      setLoading(false);
      return { success: false, error: 'Supabase is not configured yet. Set credentials in production.' };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setLoading(false);
        return { success: false, error: error.message };
      }
      setLoading(false);
      return { success: true };
    } catch (e: any) {
      setLoading(false);
      return { success: false, error: e.message || 'An unexpected error occurred' };
    }
  };

  const signup = async (email: string, password: string, fullName: string) => {
    setLoading(true);
    if (!isSupabaseConfigured) {
      setLoading(false);
      return { success: false, error: 'Supabase is not configured yet. Set credentials in production.' };
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });
      if (error) {
        setLoading(false);
        return { success: false, error: error.message };
      }
      setLoading(false);
      return { success: true };
    } catch (e: any) {
      setLoading(false);
      return { success: false, error: e.message || 'An unexpected error occurred' };
    }
  };

  const logout = async () => {
    setLoading(true);
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setRole(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
