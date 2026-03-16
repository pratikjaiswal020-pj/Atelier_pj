import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabaseClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function initAuth() {
      const { data: { session } } = await supabase.auth.getSession();

      if (!isMounted) return;

      if (session?.user) {
        // Load profile info if needed
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', session.user.id)
          .single();

        setUser({
          id: session.user.id,
          email: session.user.email,
          ...profile
        });
      }

      setLoading(false);
    }

    initAuth();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!isMounted) return;

      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', session.user.id)
          .single();

        setUser({
          id: session.user.id,
          email: session.user.email,
          ...profile
        });
      } else {
        setUser(null);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;

    const sessionUser = data.user;
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', sessionUser.id)
      .single();

    const fullUser = {
      id: sessionUser.id,
      email: sessionUser.email,
      ...profile
    };

    setUser(fullUser);
    return fullUser;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name }
      }
    });
    if (error) throw error;

    const sessionUser = data.user;

    if (!sessionUser) {
      return null;
    }

    // 1. Create Organization
    const { data: org } = await supabase
      .from('organizations')
      .insert({ name: `${name}'s Office`, slug: `org-${sessionUser.id.slice(0, 8)}` })
      .select()
      .single();

    // 2. Create Profile and link Organization
    const { data: profile } = await supabase
      .from('profiles')
      .insert({
        user_id: sessionUser.id,
        full_name: name,
        default_organization_id: org?.id
      })
      .select('*')
      .single();
    
    // 3. Create Membership (Owner)
    if (org) {
      await supabase.from('memberships').insert({
        user_id: sessionUser.id,
        organization_id: org.id,
        role: 'owner'
      });
    }

    const fullUser = {
      id: sessionUser.id,
      email: sessionUser.email,
      ...profile,
      organization_id: org?.id
    };

    setUser(fullUser);
    return fullUser;
  }, []);

  const logout = useCallback(() => {
    supabase.auth.signOut();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
