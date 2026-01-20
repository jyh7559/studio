import { supabase } from "./supabase";
import type { UserProfile } from "../lib/types";

/**
 * Authentication service for Supabase
 */
export class SupabaseAuthService {
  /**
   * Sign up a new user
   */
  static async signUp(email: string, password: string, userData: Partial<UserProfile> = {}) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          ...userData,
          created_at: new Date().toISOString()
        }
      }
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  /**
   * Sign in an existing user
   */
  static async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  /**
   * Sign out the current user
   */
  static async signOut() {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      throw new Error(error.message);
    }
  }

  /**
   * Get the current authenticated user
   */
  static async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error) {
      // Return null if no user is logged in (which is a valid state)
      if (error.message.includes('Auth session missing!') || error.status === 401) {
        return null;
      }
      // Throw for other errors
      throw new Error(error.message);
    }

    return user;
  }

  /**
   * Update user profile
   */
  static async updateUserProfile(userData: Partial<UserProfile>) {
    const { data, error } = await supabase.auth.updateUser({
      data: userData
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  /**
   * Send password reset email
   */
  static async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
      throw new Error(error.message);
    }
  }

  /**
   * Listen to auth state changes
   */
  static onAuthStateChange(callback: (event: any, session: any) => void) {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(callback);
    
    return subscription;
  }
}
