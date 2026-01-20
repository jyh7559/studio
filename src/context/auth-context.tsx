"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { UserProfile } from '@/lib/types';
import { SupabaseAuthService } from '@/lib/supabase-auth';
import { SupabaseDBService } from '@/lib/supabase-db';

interface AuthContextType {
  user: UserProfile | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, userData?: Partial<UserProfile>) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Initialize auth state
    initializeAuth();

    // Set up auth state listener
    const subscription = SupabaseAuthService.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        if (session?.user) {
          const userProfile = await SupabaseDBService.getUserProfile(session.user.id);
          if (userProfile) {
            setUser(userProfile);
            setIsAuthenticated(true);
          } else {
            // If user doesn't have a profile in our DB, create one
            const newProfile: UserProfile = {
              id: session.user.id,
              name: session.user.user_metadata.name || session.user.email.split('@')[0],
              email: session.user.email,
              role: 'user',
              company: '',
              plan: 'starter',
              avatar: session.user.user_metadata.avatar || '',
              xp: 0,
              level: 1,
              streak: 0
            };

            const createdProfile = await SupabaseDBService.upsertUserProfile(newProfile);
            if (createdProfile) {
              setUser(createdProfile);
              setIsAuthenticated(true);
            }
          }
        }
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setIsAuthenticated(false);
      }

      setLoading(false);
    });

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

  const initializeAuth = async () => {
    try {
      const currentUser = await SupabaseAuthService.getCurrentUser();
      if (currentUser) {
        const userProfile = await SupabaseDBService.getUserProfile(currentUser.id);
        if (userProfile) {
          setUser(userProfile);
          setIsAuthenticated(true);
        } else {
          // Create a profile for the user if it doesn't exist
          const newProfile: UserProfile = {
            id: currentUser.id,
            name: currentUser.user_metadata?.name || currentUser.email?.split('@')[0] || 'User',
            email: currentUser.email || '',
            role: 'user',
            company: '',
            plan: 'starter',
            avatar: currentUser.user_metadata?.avatar || '',
            xp: 0,
            level: 1,
            streak: 0
          };

          const createdProfile = await SupabaseDBService.upsertUserProfile(newProfile);
          if (createdProfile) {
            setUser(createdProfile);
            setIsAuthenticated(true);
          }
        }
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      await SupabaseAuthService.signIn(email, password);
      // The auth state change listener will handle updating the user state
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const signup = async (email: string, password: string, userData: Partial<UserProfile> = {}) => {
    try {
      setLoading(true);
      const result = await SupabaseAuthService.signUp(email, password, userData);

      if (result.user) {
        // Create a profile for the new user
        const newProfile: UserProfile = {
          id: result.user.id,
          name: userData.name || email.split('@')[0],
          email: email,
          role: userData.role || 'user',
          company: userData.company || '',
          plan: userData.plan || 'starter',
          avatar: userData.avatar || '',
          xp: 0,
          level: 1,
          streak: 0
        };

        const createdProfile = await SupabaseDBService.upsertUserProfile(newProfile);
        if (createdProfile) {
          setUser(createdProfile);
          setIsAuthenticated(true);
        }
      }
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await SupabaseAuthService.signOut();
      // The auth state change listener will handle updating the user state
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading, isAuthenticated }}>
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
