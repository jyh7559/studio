import type { LucideIcon } from 'lucide-react';

export type PlanType = 'starter' | 'pro' | 'team' | 'enterprise';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  company: string;
  plan: PlanType;
  avatar: string;
  xp: number; // Gamification
  level: number;
  streak: number;
}

export interface PlanConfig {
  name: string;
  label: string;
  limits: {
    signalsPerDay: number;
    savedSearches: number;
    alerts: number;
    premiumDatasets: boolean;
    exports: boolean;
    teamMembers: number;
  };
}

export interface Signal {
  id: string;
  title: string;
  company: string;
  category: 'funding' | 'ma' | 'executive' | 'expansion' | 'product';
  summary: string;
  confidence: number;
  sourceCount: number;
  publishedAt: string;
  amount?: string;
  tags: string[];
  isLocked?: boolean; // For lower tiers
}

export interface Dataset {
  id: string;
  name: string;
  description: string;
  recordCount: number;
  frequency: string;
  isPremium: boolean;
  icon: LucideIcon;
  color: string;
  tags: string[];
  columns: {
    name: string;
    type: 'text' | 'number' | 'date' | 'select' | 'currency';
  }[];
}

export interface AlertRule {
  id: string;
  name: string;
  condition: string;
  channel: 'Email' | 'Slack' | 'Webhook';
  active: boolean;
  lastTriggered: string;
  frequency: 'Real-time' | 'Daily Digest';
}

export interface SavedItem {
  id: string;
  title: string;
  type: 'bookmark' | 'search';
  date: string;
  meta: string;
  tags?: string[];
}

export interface Notification {
  id: string;
  title: string;
  time: string;
  read: boolean;
  type: 'alert' | 'system' | 'mention';
}
