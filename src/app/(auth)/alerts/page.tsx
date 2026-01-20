"use client";

import React, { useState, useContext } from 'react';
import { useAuth } from '@/context/auth-context';
import { PLANS, MOCK_ALERTS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Lock, Plus, Zap } from 'lucide-react';
import { AppLayout } from '@/components/layout/app-layout';

const LayoutContext = React.createContext<{ setUpgradeOpen: (open: boolean) => void }>({ setUpgradeOpen: () => {} });

const AlertsPageContent = () => {
    const { user } = useAuth();
    const { setUpgradeOpen } = useContext(LayoutContext);
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    if (!user) return null;

    const limits = PLANS[user.plan].limits;
    const currentCount = MOCK_ALERTS.length;
    const isLimitReached = currentCount >= limits.alerts;

    const handleCreateClick = () => {
        if (isLimitReached) {
            setUpgradeOpen(true);
        } else {
            // In a real app, this would open a creation form/modal
            setIsCreateOpen(true);
        }
    };

    return (
        <div className="animate-in relative">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-white">Alert Rules</h2>
                    <div className="flex items-center gap-2 mt-1">
                        <p className="text-slate-400 text-sm">Configure real-time notifications</p>
                        <span className="text-xs px-2 py-0.5 bg-slate-800 rounded text-slate-400 border border-slate-700">
                            {currentCount} / {limits.alerts === Infinity ? '∞' : limits.alerts} used
                        </span>
                    </div>
                </div>
                <Button
                    variant={isLimitReached ? "premium" : "primary"}
                    icon={isLimitReached ? Lock : Plus}
                    onClick={handleCreateClick}
                >
                    {isLimitReached ? "Unlock More Alerts" : "Create Alert"}
                </Button>
            </div>
            <div className="grid grid-cols-1 gap-4">
                {MOCK_ALERTS.map(alert => (
                    <Card key={alert.id} className="group hover:border-primary/50 flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                            <div className={cn("w-2 h-2 rounded-full flex-shrink-0", alert.active ? "bg-accent shadow-[0_0_8px_hsl(var(--accent))]" : "bg-slate-700")} />
                            <div>
                                <h4 className="text-white font-medium flex items-center gap-2">
                                    {alert.name}
                                    {alert.frequency === 'Real-time' && <Zap size={12} className="text-accent" />}
                                </h4>
                                <div className="text-sm text-slate-500 font-code mt-1 bg-slate-900/50 px-2 py-1 rounded w-fit border border-border">
                                    {alert.condition}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="flex flex-col items-end text-right">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs text-slate-500">Channel</span>
                                    <Badge variant={alert.channel === 'Slack' ? 'purple' : alert.channel === 'Email' ? 'blue' : 'slate'} className="py-0">{alert.channel}</Badge>
                                </div>
                                <span className="text-xs text-slate-600">Last triggered: {alert.lastTriggered}</span>
                            </div>
                        </div>
                    </Card>
                ))}
                {user.plan === 'starter' && Array.from({ length: PLANS.pro.limits.alerts - 1 }).map((_, i) => (
                  (i < 1) &&
                    <div key={i} onClick={() => setUpgradeOpen(true)} className="border border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-900/30 transition-colors group">
                        <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-slate-600 group-hover:text-purple-400 group-hover:bg-purple-500/10 transition-colors mb-2">
                            <Lock size={20} />
                        </div>
                        <h4 className="text-slate-400 font-medium">Additional Alert Slots Locked</h4>
                        <p className="text-xs text-slate-500">Upgrade to Pro to create up to {PLANS.pro.limits.alerts} alerts.</p>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default function AlertsPage() {
    const { user } = useAuth();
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
    
    const findLayout = (el: any): any => {
        if (!el) return null;
        if (el.type === AppLayout) return el;
        if (el.props && el.props.children) {
            let child : any = null;
            React.Children.forEach(el.props.children, c => {
                const found = findLayout(c);
                if (found) child = found;
            })
            return child;
        }
        return null;
    };
    
    if (!user) return null;

    return (
         <div ref={ref} className="h-full w-full">
            <LayoutContext.Provider value={{ setUpgradeOpen }}>
                <AlertsPageContent />
            </LayoutContext.Provider>
        </div>
    );
}