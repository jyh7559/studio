import type { UserProfile, PlanType, PlanConfig, Signal, Dataset, AlertRule, SavedItem, Notification } from './types';
import { Briefcase, TrendingUp, User, Activity } from 'lucide-react';

export const MOCK_USER: UserProfile = {
  id: 'u1',
  name: 'Alex Sterling',
  email: 'alex@venture.cap',
  role: 'Investment Associate',
  company: 'Sterling VC',
  plan: 'starter',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  xp: 1250,
  level: 3,
  streak: 5
};

export const PLANS: Record<PlanType, PlanConfig> = {
  starter: { name: 'starter', label: 'Starter', limits: { signalsPerDay: 50, savedSearches: 1, alerts: 1, premiumDatasets: false, exports: false, teamMembers: 1 } },
  pro: { name: 'pro', label: 'Pro', limits: { signalsPerDay: 500, savedSearches: 20, alerts: 10, premiumDatasets: true, exports: true, teamMembers: 1 } },
  team: { name: 'team', label: 'Team', limits: { signalsPerDay: Infinity, savedSearches: Infinity, alerts: Infinity, premiumDatasets: true, exports: true, teamMembers: 10 } },
  enterprise: { name: 'enterprise', label: 'Enterprise', limits: { signalsPerDay: Infinity, savedSearches: Infinity, alerts: Infinity, premiumDatasets: true, exports: true, teamMembers: Infinity } }
};

export const generateSignals = (count: number, userPlan: PlanType): Signal[] => {
  const categories = ['funding', 'ma', 'executive', 'expansion', 'product'] as const;
  const companies = ['Acme Corp', 'Globex', 'Soylent', 'Umbrella', 'Stark Ind', 'Wayne Ent', 'Cyberdyne'];
  return Array.from({ length: count }).map((_, i) => {
    const isLocked = userPlan === 'starter' && i % 3 === 0;
    return {
      id: `sig-${i}`,
      title: isLocked ? "High-Value Market Moving Event Detected" : `${companies[i % companies.length]} announces major strategic shift in Q${(i % 4) + 1}`,
      company: companies[i % companies.length],
      category: categories[i % categories.length],
      summary: isLocked ? "This intelligence is reserved for Pro and Enterprise plans. Upgrade to reveal details." : "Leveraging new AI capabilities to expand market share in the APAC region following recent regulatory approvals.",
      confidence: Math.floor(Math.random() * (100 - 85) + 85),
      sourceCount: Math.floor(Math.random() * 12) + 1,
      publishedAt: `${Math.floor(Math.random() * 24)}h ago`,
      amount: i % 3 === 0 ? `$${Math.floor(Math.random() * 50) + 10}M` : undefined,
      tags: ['AI', 'APAC', 'Growth'],
      isLocked
    };
  });
};

export const DATASETS: Dataset[] = [
  { id: 'mna', name: 'Global M&A Transactions', description: 'Comprehensive data on mergers, acquisitions, and divestitures updated hourly.', recordCount: 15420, frequency: 'Real-time', isPremium: true, icon: Briefcase, color: 'from-blue-500/20 to-cyan-500/20', tags: ['Finance', 'Strategic'], columns: [{ name: 'Date', type: 'date' }, { name: 'Acquirer', type: 'text' }, { name: 'Target', type: 'text' }, { name: 'Deal Size', type: 'currency' }, { name: 'Status', type: 'select' }, { name: 'Sector', type: 'select' }] },
  { id: 'fund', name: 'Venture Fundraising', description: 'Global VC and PE funding rounds, including stealth and pre-seed activity.', recordCount: 8900, frequency: 'Daily', isPremium: false, icon: TrendingUp, color: 'from-accent/20 to-green-500/20', tags: ['VC', 'Startups'], columns: [{ name: 'Date', type: 'date' }, { name: 'Company', type: 'text' }, { name: 'Round', type: 'select' }, { name: 'Amount', type: 'currency' }, { name: 'Investor', type: 'text' }, { name: 'Sector', type: 'select' }] },
  { id: 'exec', name: 'Executive Moves', description: 'Track C-suite hires, departures, and board appointments across 50k+ firms.', recordCount: 4500, frequency: 'Weekly', isPremium: false, icon: User, color: 'from-purple-500/20 to-pink-500/20', tags: ['HR', 'Leadership'], columns: [{ name: 'Date', type: 'date' }, { name: 'Company', type: 'text' }, { name: 'Executive', type: 'text' }, { name: 'Role', type: 'text' }, { name: 'Type', type: 'select' }, { name: 'Location', type: 'text' }] },
  { id: 'layoff', name: 'Workforce Reductions', description: 'Real-time tracking of layoff announcements and WARN notices globally.', recordCount: 1200, frequency: 'Real-time', isPremium: true, icon: Activity, color: 'from-orange-500/20 to-red-500/20', tags: ['Labor', 'Risk'], columns: [{ name: 'Date', type: 'date' }, { name: 'Company', type: 'text' }, { name: 'Employees', type: 'number' }, { name: '% Workforce', type: 'number' }, { name: 'Location', type: 'text' }, { name: 'Source', type: 'text' }] },
];

export const MOCK_ALERTS: AlertRule[] = [
  { id: 'a1', name: 'Fintech Series B+', condition: 'Category: Funding AND Amount > $50M', channel: 'Slack', active: true, lastTriggered: '2h ago', frequency: 'Real-time' },
];

export const MOCK_SAVED: SavedItem[] = [
  { id: 's1', title: 'SaaS Companies in Europe', type: 'search', date: 'Oct 24, 2023', meta: '1,240 results' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Plan Update: 80% of signal limit reached', time: '10 mins ago', read: false, type: 'system' },
  { id: 'n2', title: 'Alert Triggered: Fintech Series B+', time: '2 mins ago', read: false, type: 'alert' },
];

export const UPGRADE_FEATURES = [
  'Unlimited Signal Views',
  'Premium Dataset Access',
  'Unlimited Alerts & Search',
  'Export to CSV/JSON'
];
