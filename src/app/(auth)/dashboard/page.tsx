"use client";

import { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/navigation';
import {
  Zap, Bell, Lock, ArrowUpRight, Flame, Trophy, Crown, Activity, Loader2
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { motion } from 'framer-motion';

import { useAuth } from '@/context/auth-context';
import { SupabaseDBService } from '@/lib/supabase-db';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SignalCard } from '@/components/dashboard/signal-card';
import type { Signal } from '@/lib/types';

// A bit of a hack to get the setUpgradeModalOpen function from the layout
const LayoutContext = React.createContext<{ setUpgradeOpen: (open: boolean) => void }>({ setUpgradeOpen: () => {} });

// This component will be wrapped in AuthenticatedLayout, which provides the context.
const DashboardPageContent = () => {
    const { user } = useAuth();
    const router = useRouter();
    const { setUpgradeOpen } = useContext(LayoutContext);
    const [signals, setSignals] = useState<Signal[]>([]);
    const [loadingSignals, setLoadingSignals] = useState(true);

    useEffect(() => {
      if (user?.id) {
        const fetchSignals = async () => {
          setLoadingSignals(true);
          try {
            const userSignals = await SupabaseDBService.getSignals(user.id, 5);
            const signalsWithLock = userSignals.map(signal => ({
                ...signal,
                isLocked: user.plan === 'starter' && signal.isLocked,
            }));
            setSignals(signalsWithLock);
          } catch (error) {
            console.error("Failed to fetch signals", error);
          } finally {
            setLoadingSignals(false);
          }
        };
        fetchSignals();
      } else {
        setLoadingSignals(false);
      }
    }, [user?.id, user?.plan]);
    
    if (!user) return null;

    const chartData = [
        { name: 'Mon', signals: 400 }, { name: 'Tue', signals: 300 },
        { name: 'Wed', signals: 550 }, { name: 'Thu', signals: 480 },
        { name: 'Fri', signals: 700 }, { name: 'Sat', signals: 200 },
        { name: 'Sun', signals: 350 },
    ];
    
    const xpToNextLevel = 2000;
    const progress = (user.xp / xpToNextLevel) * 100;

    return (
        <div className="space-y-6 animate-in">
            {/* Gamification Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="col-span-2 bg-gradient-to-r from-slate-900 to-slate-800 border-slate-700 relative overflow-hidden flex items-center p-0">
                    <div className="p-6 flex-1 relative z-10">
                        <div className="flex items-center gap-3 mb-2">
                            <Badge variant="gold" className="flex items-center gap-1"><Crown size={10} /> Level {user.level} Analyst</Badge>
                            <span className="text-xs text-slate-400">Member since 2023</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">Good afternoon, {user.name.split(' ')[0]}</h3>
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs text-slate-300">
                                <span>XP Progress</span>
                                <span>{user.xp} / {xpToNextLevel} XP</span>
                            </div>
                            <div className="w-full bg-slate-900/50 h-2 rounded-full overflow-hidden border border-slate-700">
                                <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500" style={{ width: `${progress}%` }}></div>
                            </div>
                            <p className="text-[10px] text-slate-500">Next reward: Unlock 'Market Oracle' Badge at Level 4</p>
                        </div>
                    </div>
                    <div className="h-full w-32 bg-gradient-to-l from-accent/10 to-transparent absolute right-0 top-0"></div>
                    <Trophy className="absolute right-8 text-slate-800 w-24 h-24 opacity-50 rotate-12" />
                </Card>
                <Card className="flex flex-col justify-center items-center text-center">
                    <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center mb-2">
                        <Flame size={24} />
                    </div>
                    <h4 className="text-2xl font-bold text-white">{user.streak} Day</h4>
                    <p className="text-sm text-slate-400">Insight Streak</p>
                    <p className="text-[10px] text-slate-500 mt-2">Log in tomorrow to keep it going!</p>
                </Card>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card onClick={() => {}} className="cursor-pointer hover:border-primary/50 group transition-all">
                    <div className="flex justify-between items-start">
                        <p className="text-slate-400 text-sm">Daily Signals</p>
                        <Zap size={20} className="text-slate-600 group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="text-2xl font-code text-white mt-2 group-hover:text-primary">2,845</h3>
                    <span className="text-accent text-xs flex items-center mt-2"><ArrowUpRight size={12} className="mr-1"/> +12%</span>
                </Card>
                <Card onClick={() => router.push('/alerts')} className="cursor-pointer hover:border-primary/50 group transition-all">
                    <div className="flex justify-between items-start">
                        <p className="text-slate-400 text-sm">Alerts</p>
                        <Bell size={20} className="text-slate-600 group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="text-2xl font-code text-white mt-2 group-hover:text-primary">8</h3>
                    <span className="text-slate-500 text-xs mt-2">Active Rules</span>
                </Card>
                <Card onClick={() => setUpgradeOpen(true)} className="cursor-pointer border-purple-900/30 bg-purple-900/5 hover:border-purple-500/50 group transition-all">
                    <div className="flex justify-between items-start">
                        <p className="text-purple-300 text-sm">Missed Signals</p>
                        <Lock size={20} className="text-purple-500/50 group-hover:text-purple-400 transition-colors" />
                    </div>
                    <h3 className="text-2xl font-code text-white mt-2 group-hover:text-purple-300">142</h3>
                    <span className="text-purple-400 text-xs mt-2">Premium signals hidden</span>
                </Card>
                <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/30">
                    <p className="text-primary text-sm font-medium">Intel Score</p>
                    <div className="mt-2 flex items-baseline gap-1">
                        <h3 className="text-3xl font-code text-white">98</h3>
                        <span className="text-xs text-slate-400">/100</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1 mt-3 rounded-full overflow-hidden">
                        <div className="h-full bg-accent w-[98%]"></div>
                    </div>
                </Card>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                            <Activity size={18} className="text-primary" /> Priority Signals
                        </h2>
                        <Button variant="ghost" size="sm">Customize Feed</Button>
                    </div>
                    <div className="space-y-3">
                        {loadingSignals ? (
                          <div className="flex items-center justify-center p-8">
                            <Loader2 className="w-8 h-8 animate-spin text-primary" />
                          </div>
                        ) : signals.length > 0 ? (
                            signals.map(s => <SignalCard key={s.id} signal={s} />)
                        ) : (
                          <Card className="text-center p-8 text-slate-500">
                              No signals found.
                          </Card>
                        )}
                    </div>
                </div>
                <div className="space-y-6">
                    <Card>
                        <h3 className="text-sm font-medium text-slate-300 mb-4">Volume Trend</h3>
                        <div className="h-[200px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorSig" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <Area type="monotone" dataKey="signals" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorSig)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

// Parent component to provide context to the page
import React from 'react';
import { AppLayout } from '@/components/layout/app-layout';

export default function DashboardPage() {
    const { user } = useAuth();
    
    // This is a bit of a pattern to get props from a layout to a page in App Router
    const findLayout = (el: any): any => {
        if (el.type === AppLayout) return el;
        if (el.props && el.props.children) {
            let child;
            React.Children.forEach(el.props.children, c => {
                if (c) child = findLayout(c)
            })
            return child;
        }
    };
    
    // We get the setUpgradeOpen function from the layout this way
    const [setUpgradeOpen, setSetUpgradeOpen] = React.useState(() => (b: boolean) => {});
    const ref = React.useRef<any>();
    
    React.useEffect(() => {
        if(ref.current) {
            const layout = findLayout(ref.current);
            if (layout) {
                setSetUpgradeOpen(() => layout.props.setUpgradeModalOpen);
            }
        }
    }, [ref, user]);

    if (!user) return null;

    return (
        <div ref={ref} className="h-full w-full">
            <LayoutContext.Provider value={{ setUpgradeOpen }}>
                <DashboardPageContent />
            </LayoutContext.Provider>
        </div>
    )
}