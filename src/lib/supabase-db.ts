import { supabase } from "./supabase";
import type { UserProfile, Signal, Dataset, AlertRule, Notification } from "../lib/types";

/**
 * Database operations service for Supabase
 */
export class SupabaseDBService {
  /**
   * User Profile Operations
   */

  // Get user profile
  static async getUserProfile(userId: string): Promise<UserProfile | null> {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Error fetching user profile:", error);
      return null;
    }

    return data as UserProfile;
  }

  // Create or update user profile
  static async upsertUserProfile(profile: UserProfile): Promise<UserProfile | null> {
    const { data, error } = await supabase
      .from("profiles")
      .upsert([profile], { onConflict: "id" })
      .select()
      .single();

    if (error) {
      console.error("Error upserting user profile:", error);
      return null;
    }

    return data as UserProfile;
  }

  /**
   * Signals Operations
   */

  // Get signals for a user
  static async getSignals(userId: string, limit = 20, offset = 0): Promise<Signal[]> {
    const { data, error } = await supabase
      .from("signals")
      .select("*")
      .eq("user_id", userId)
      .order("published_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error("Error fetching signals:", error);
      return [];
    }

    return data as Signal[];
  }

  // Create a new signal
  static async createSignal(signal: Omit<Signal, "id">): Promise<Signal | null> {
    const { data, error } = await supabase
      .from("signals")
      .insert([{ ...signal, user_id: signal.user_id }])
      .select()
      .single();

    if (error) {
      console.error("Error creating signal:", error);
      return null;
    }

    return data as Signal;
  }

  // Update a signal
  static async updateSignal(signalId: string, updates: Partial<Signal>): Promise<Signal | null> {
    const { data, error } = await supabase
      .from("signals")
      .update(updates)
      .eq("id", signalId)
      .select()
      .single();

    if (error) {
      console.error("Error updating signal:", error);
      return null;
    }

    return data as Signal;
  }

  // Delete a signal
  static async deleteSignal(signalId: string): Promise<boolean> {
    const { error } = await supabase
      .from("signals")
      .delete()
      .eq("id", signalId);

    if (error) {
      console.error("Error deleting signal:", error);
      return false;
    }

    return true;
  }

  /**
   * Datasets Operations
   */

  // Get all datasets
  static async getDatasets(): Promise<Dataset[]> {
    const { data, error } = await supabase
      .from("datasets")
      .select("*");

    if (error) {
      console.error("Error fetching datasets:", error);
      return [];
    }

    return data as Dataset[];
  }

  // Get a specific dataset
  static async getDataset(datasetId: string): Promise<Dataset | null> {
    const { data, error } = await supabase
      .from("datasets")
      .select("*")
      .eq("id", datasetId)
      .single();

    if (error) {
      console.error("Error fetching dataset:", error);
      return null;
    }

    return data as Dataset;
  }

  /**
   * Alerts Operations
   */

  // Get alerts for a user
  static async getAlerts(userId: string): Promise<AlertRule[]> {
    const { data, error } = await supabase
      .from("alerts")
      .select("*")
      .eq("user_id", userId);

    if (error) {
      console.error("Error fetching alerts:", error);
      return [];
    }

    return data as AlertRule[];
  }

  // Create a new alert
  static async createAlert(alert: Omit<AlertRule, "id">): Promise<AlertRule | null> {
    const { data, error } = await supabase
      .from("alerts")
      .insert([{ ...alert, user_id: alert.user_id }])
      .select()
      .single();

    if (error) {
      console.error("Error creating alert:", error);
      return null;
    }

    return data as AlertRule;
  }

  // Update an alert
  static async updateAlert(alertId: string, updates: Partial<AlertRule>): Promise<AlertRule | null> {
    const { data, error } = await supabase
      .from("alerts")
      .update(updates)
      .eq("id", alertId)
      .select()
      .single();

    if (error) {
      console.error("Error updating alert:", error);
      return null;
    }

    return data as AlertRule;
  }

  // Delete an alert
  static async deleteAlert(alertId: string): Promise<boolean> {
    const { error } = await supabase
      .from("alerts")
      .delete()
      .eq("id", alertId);

    if (error) {
      console.error("Error deleting alert:", error);
      return false;
    }

    return true;
  }

  /**
   * Notifications Operations
   */

  // Get notifications for a user
  static async getNotifications(userId: string, limit = 20, offset = 0): Promise<Notification[]> {
    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", userId)
      .order("time", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error("Error fetching notifications:", error);
      return [];
    }

    return data as Notification[];
  }

  // Create a new notification
  static async createNotification(notification: Omit<Notification, "id">): Promise<Notification | null> {
    const { data, error } = await supabase
      .from("notifications")
      .insert([{ ...notification, user_id: notification.user_id }])
      .select()
      .single();

    if (error) {
      console.error("Error creating notification:", error);
      return null;
    }

    return data as Notification;
  }

  // Update a notification
  static async updateNotification(notificationId: string, updates: Partial<Notification>): Promise<Notification | null> {
    const { data, error } = await supabase
      .from("notifications")
      .update(updates)
      .eq("id", notificationId)
      .select()
      .single();

    if (error) {
      console.error("Error updating notification:", error);
      return null;
    }

    return data as Notification;
  }

  // Mark notifications as read
  static async markNotificationsAsRead(userId: string, notificationIds: string[]): Promise<boolean> {
    const { error } = await supabase
      .from("notifications")
      .update({ read: true })
      .eq("user_id", userId)
      .in("id", notificationIds);

    if (error) {
      console.error("Error marking notifications as read:", error);
      return false;
    }

    return true;
  }
}
