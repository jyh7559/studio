"use client";

import React, { useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { PLANS, DATASETS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Download, Lock, X } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { AppLayout } from '@/components/layout/app-layout';

const LayoutContext = React.createContext<{ setUpgradeOpen: (open: boolean) => void }>({ setUpgradeOpen: () => {} });

const DatasetTable = ({ datasetId }: { datasetId: string }) => {
    const { user } = useAuth();
    const { setUpgradeOpen } = useContext(LayoutContext);
    const router = useRouter();
    const [selectedRow, setSelectedRow] = useState<number | null>(null);

    const dataset = DATASETS.find(d => d.id === datasetId) || DATASETS[0];

    if (!user) return null;

    const isPremiumLocked = dataset.isPremium && !PLANS[user.plan].limits.premiumDatasets;
    const isExportsLocked = !PLANS[user.plan].limits.exports;

    const getRowData = (idx: number) => {
        const base = idx + 1;
        switch (datasetId) {
            case 'mna': return [`2023-10-2${base % 9}`, 'TechCorp Inc.', 'InnovateAI Ltd', `$${(base * 1.5).toFixed(1)}B`, base % 2 ? 'Announced' : 'Completed', 'Technology'];
            case 'fund': return [`2023-10-2${base % 9}`, 'Stark Industries', 'Series B', `$${base * 10}M`, 'Sequoia', 'Energy'];
            case 'exec': return [`2023-10-2${base % 9}`, 'Wayne Ent.', 'Lucius Fox', 'CEO', 'Promotion', 'Gotham'];
            case 'layoff': return [`2023-10-2${base % 9}`, 'Meta', `${base * 100}`, '15%', 'Remote', 'WARN Notice'];
            default: return [];
        }
    };

    return (
        <div className="h-full flex flex-col animate-in">
            <div className="flex flex-col gap-4 mb-4 flex-shrink-0">
                <div className="flex items-start justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                            <span className="hover:text-white cursor-pointer" onClick={() => router.push('/datasets')}>Datasets</span>
                            <ChevronRight size={10} />
                            <span className="text-white">{dataset.name}</span>
                        </div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-3">
                            {dataset.name}
                            {dataset.isPremium && <Badge variant="purple" className="text-[10px] py-0">PREMIUM</Badge>}
                        </h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant={isExportsLocked ? "ghost" : "outline"}
                            size="sm"
                            icon={isExportsLocked ? Lock : Download}
                            className={cn(isExportsLocked && "text-slate-500")}
                            onClick={() => isExportsLocked ? setUpgradeOpen(true) : null}
                        >
                            Export
                        </Button>
                    </div>
                </div>
            </div>
            <div className="flex-1 flex gap-4 overflow-hidden bg-background relative">
                <div className="flex-1 overflow-auto custom-scrollbar flex flex-col border border-border rounded-lg relative">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="bg-slate-900/95 text-slate-400 font-medium border-b border-border sticky top-0 z-10 backdrop-blur-sm">
                            <tr>
                                <th className="p-3 w-12 border-r border-border/50 text-center"><Checkbox id="check-all" className="border-slate-600 data-[state=checked]:bg-primary" /></th>
                                {dataset.columns.map((col, i) => (
                                    <th key={i} className="px-4 py-3 whitespace-nowrap border-r border-border/50">{col.name}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {Array.from({ length: 30 }).map((_, i) => {
                                const rowData = getRowData(i);
                                const isRowLocked = isPremiumLocked && i > 4;
                                return (
                                    <tr
                                        key={i}
                                        onClick={() => !isRowLocked && setSelectedRow(i)}
                                        className={cn(
                                            "transition-colors group",
                                            isRowLocked ? "pointer-events-none" : "cursor-pointer hover:bg-slate-800/30",
                                            selectedRow === i && "bg-primary/10"
                                        )}
                                    >
                                        <td className="px-3 border-r border-border/50 text-center py-3"><Checkbox id={`check-${i}`} disabled={isRowLocked} className="border-slate-600 data-[state=checked]:bg-primary" /></td>
                                        {rowData.map((cell, idx) => (
                                            <td key={idx} className="px-4 whitespace-nowrap border-r border-border/50 py-3 relative">
                                                <span className={cn(isRowLocked && "blur-sm opacity-30 select-none")}>{cell}</span>
                                            </td>
                                        ))}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {isPremiumLocked && (
                        <div className="absolute inset-x-0 bottom-0 top-40 bg-gradient-to-b from-transparent to-background z-20 flex flex-col items-center justify-center pointer-events-auto">
                            <div className="bg-background border border-border p-8 rounded-2xl shadow-2xl text-center max-w-md mx-4">
                                <div className="w-12 h-12 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Lock size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Premium Dataset</h3>
                                <p className="text-slate-400 mb-6">This dataset is available exclusively on Pro and Enterprise plans. Upgrade to access full historical data and real-time updates.</p>
                                <Button variant="premium" className="w-full" onClick={() => setUpgradeOpen(true)}>Unlock Full Access</Button>
                            </div>
                        </div>
                    )}
                </div>
                <AnimatePresence>
                    {selectedRow !== null && (
                        <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: 420, opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            className="border-l border-border bg-slate-900 flex flex-col h-full overflow-hidden shadow-2xl z-20 rounded-r-lg"
                        >
                            <div className="px-6 py-4 border-b border-border flex justify-between items-center bg-slate-900 flex-shrink-0">
                                <h3 className="font-bold text-white">Record Details</h3>
                                <button onClick={() => setSelectedRow(null)}><X size={16} className="text-slate-400 hover:text-white" /></button>
                            </div>
                            <div className="p-6 overflow-y-auto">
                                <div className="p-4 bg-background rounded-xl border border-border mb-4">
                                    <span className="text-xs text-slate-500 block mb-1">Deal Value</span>
                                    <span className="text-xl font-code text-accent">${(selectedRow + 1) * 1.5}B</span>
                                </div>
                                <p className="text-sm text-slate-400">Detailed intelligence data, analysis, and source links would appear here. This panel provides context for the selected row.</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default function DatasetDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { user } = useAuth();
    const resolvedParams = React.use(params);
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

    // Helper to find the AppLayout to get its props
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
                <DatasetTable datasetId={resolvedParams.id} />
            </LayoutContext.Provider>
        </div>
    );
}
