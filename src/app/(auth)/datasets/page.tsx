"use client";

import { useRouter } from 'next/navigation';
import { DATASETS } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function DatasetsPage() {
    const router = useRouter();
    return (
        <div className="space-y-8 animate-in">
            <div>
                <h2 className="text-2xl font-bold text-white mb-2">Data Intelligence Feeds</h2>
                <p className="text-slate-400 text-sm max-w-2xl">Access real-time structured data streams for your business intelligence needs.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {DATASETS.map(d => (
                    <div
                        key={d.id}
                        onClick={() => router.push(`/datasets/${d.id}`)}
                        className="group cursor-pointer bg-background border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-[0_0_20px_rgba(43,167,177,0.1)] transition-all flex flex-col h-full relative"
                    >
                        <div className={cn("h-2 bg-gradient-to-r", d.color)}></div>
                        <div className="p-5 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-slate-900 rounded-lg text-white border border-slate-800 group-hover:bg-primary group-hover:border-primary transition-colors">
                                    <d.icon size={22} />
                                </div>
                                {d.isPremium && <Badge variant="purple" className="text-[10px] py-0.5">PREMIUM</Badge>}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{d.name}</h3>
                            <p className="text-sm text-slate-400 mb-6 flex-1 leading-relaxed">{d.description}</p>
                            <div className="flex items-center justify-between text-xs text-slate-500 border-t border-border pt-4 mt-auto">
                                <div className="flex flex-col">
                                    <span className="text-white font-code font-medium">{d.recordCount.toLocaleString()}</span>
                                    <span>records</span>
                                </div>
                                <div className="flex flex-col text-right">
                                    <span className="text-white font-medium">{d.frequency}</span>
                                    <span>updates</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
