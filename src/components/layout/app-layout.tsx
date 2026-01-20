"use client";

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { LayoutProvider } from '@/context/layout-context';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { UserProfile } from '@/lib/types';
import { MOCK_NOTIFICATIONS } from '@/lib/mock-data';
import { UpgradeModal } from '@/components/layout/upgrade-modal';
import {
  Search, Bell, Bookmark, Settings, ChevronRight, LayoutDashboard,
  Database, Zap, LogOut, Menu, BellRing
} from 'lucide-react';

const NavItem = ({ id, href, icon: Icon, label, sidebarOpen, currentPath }: any) => {
  const router = useRouter();
  const isActive = currentPath.startsWith(href);

  return (
    <button
      onClick={() => router.push(href)}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
        isActive ? "bg-primary/10 text-primary" : "text-slate-400 hover:bg-slate-800 hover:text-white"
      )}
    >
      <Icon size={20} className={cn(isActive ? "text-primary" : "text-slate-500 group-hover:text-white")} />
      {sidebarOpen && <span className="font-medium text-sm">{label}</span>}
      {isActive && <motion.div layoutId="activeNav" className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />}
    </button>
  );
};

const NotificationsPanel = ({ setOpen }: { setOpen: (open: boolean) => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 10, scale: 0.95 }}
    className="absolute right-0 top-12 w-80 bg-background border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50"
  >
    <div className="p-3 border-b border-border flex justify-between items-center">
      <h4 className="font-semibold text-white text-sm">Notifications</h4>
      <span className="text-xs text-primary cursor-pointer">Mark all read</span>
    </div>
    <div className="max-h-64 overflow-y-auto custom-scrollbar">
      {MOCK_NOTIFICATIONS.map(n => (
        <div key={n.id} className="p-3 border-b border-border/50 hover:bg-slate-800/50 transition-colors cursor-pointer flex gap-3">
          <div className={cn("w-2 h-2 rounded-full mt-1.5 flex-shrink-0", n.read ? "bg-slate-700" : "bg-accent")}></div>
          <div>
            <p className={cn("text-sm mb-1", n.read ? "text-muted-foreground" : "text-foreground font-medium")}>{n.title}</p>
            <p className="text-xs text-muted-foreground">{n.time}</p>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

export function AppLayout({ children, user, upgradeModalOpen, setUpgradeModalOpen }: {
  children: React.ReactNode,
  user: UserProfile,
  upgradeModalOpen: boolean,
  setUpgradeModalOpen: (open: boolean) => void
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const currentView = pathname.split('/')[1] || 'dashboard';
  const viewParam = pathname.split('/')[2];

  const navItems = [
    { id: 'dashboard', href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'datasets', href: '/datasets', icon: Database, label: 'Datasets' },
    { id: 'ai-tools', href: '/ai-tools', icon: Zap, label: 'AI Tools' },
  ];

  const libraryItems = [
    { id: 'saved', href: '/saved', icon: Bookmark, label: 'Saved Items' },
    { id: 'alerts', href: '/alerts', icon: Bell, label: 'Alerts' },
  ];

  return (
    <LayoutProvider setUpgradeModalOpen={setUpgradeModalOpen}>
      <div className="h-screen overflow-hidden bg-background flex text-slate-200 relative">
        <UpgradeModal isOpen={upgradeModalOpen} onClose={() => setUpgradeModalOpen(false)} featureName="Premium Features" />

        <motion.aside
          animate={{ width: sidebarOpen ? 260 : 80 }}
          className="bg-background border-r border-border flex flex-col flex-shrink-0 z-20"
        >
          <div className="h-16 flex items-center px-6 border-b border-border/50">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="min-w-[32px] w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Zap size={18} className="text-background" />
              </div>
              {sidebarOpen && <span className="font-bold text-lg text-white tracking-tight">Intellizence</span>}
            </div>
          </div>
          <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
            <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap overflow-hidden">{sidebarOpen ? 'Platform' : '• • •'}</div>
            {navItems.map(item => <NavItem key={item.id} {...item} sidebarOpen={sidebarOpen} currentPath={pathname} />)}
            <div className="px-3 mb-2 mt-6 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap overflow-hidden">{sidebarOpen ? 'Library' : '• • •'}</div>
            {libraryItems.map(item => <NavItem key={item.id} {...item} sidebarOpen={sidebarOpen} currentPath={pathname} />)}
          </div>
          <div className="p-3 border-t border-border space-y-2">
            {sidebarOpen && (
              <div className="px-3 py-2 bg-slate-900 rounded-lg border border-border flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-400 capitalize">{user.plan} Plan</span>
                {user.plan === 'starter' && <button onClick={() => setUpgradeModalOpen(true)} className="text-xs text-primary hover:underline font-bold">Upgrade</button>}
              </div>
            )}
            <NavItem id="settings" href="/settings" icon={Settings} label="Settings" sidebarOpen={sidebarOpen} currentPath={pathname} />
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 mt-1 transition-colors">
              <LogOut size={20} />
              {sidebarOpen && <span className="font-medium text-sm">Sign Out</span>}
            </button>
          </div>
        </motion.aside>

        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <header className="h-16 border-b border-border bg-background/80 backdrop-blur-sm flex items-center justify-between px-6 flex-shrink-0 z-10">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-white transition-colors">
                <Menu size={20} />
              </button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="cursor-pointer hover:text-white" onClick={() => router.push('/dashboard')}>App</span>
                <ChevronRight size={14} />
                <span
                  className="text-white capitalize cursor-pointer hover:text-accent"
                  onClick={() => router.push(`/${currentView}`)}
                >
                  {currentView.replace('-', ' ')}
                </span>
                {viewParam && (
                  <>
                    <ChevronRight size={14} />
                    <span
                      className="text-slate-300 uppercase cursor-pointer hover:text-accent"
                      onClick={() => router.push(`/${currentView}/${viewParam}`)}
                    >
                      {viewParam}
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Quick search..."
                  className="bg-secondary border border-slate-700 rounded-full pl-9 pr-4 py-1.5 text-sm text-white focus:border-primary outline-none w-64 transition-all"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 border border-slate-700 rounded px-1.5 text-[10px] text-muted-foreground">⌘K</div>
              </div>
              <div className="h-8 w-[1px] bg-border mx-2"></div>
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className={cn("relative transition-colors", notificationsOpen ? "text-white" : "text-slate-400 hover:text-white")}
                >
                  <BellRing size={20} />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full border-2 border-background"></span>
                </button>
                <AnimatePresence>
                  {notificationsOpen && <NotificationsPanel setOpen={setNotificationsOpen} />}
                </AnimatePresence>
              </div>
              <div className="flex items-center gap-3 pl-2">
                {user.avatar ? (
                  <img src={user.avatar} alt="User" className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">
                      {user.name?.charAt(0)?.toUpperCase() || 'U'}
                    </span>
                  </div>
                )}
                <div className="hidden md:block text-sm">
                  <p className="text-white font-medium leading-none">{user.name}</p>
                  <p className="text-muted-foreground text-xs mt-1 leading-none">{user.company}</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
            {children}
          </main>
        </div>
      </div>
    </LayoutProvider>
  );
}
