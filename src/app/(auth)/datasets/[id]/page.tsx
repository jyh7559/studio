import React from 'react';
import { PLANS, DATASETS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ChevronRight, Download, Lock } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';

// Define the dataset table component as a server component
const DatasetTable = ({ datasetId }: { datasetId: string }) => {
    const dataset = DATASETS.find(d => d.id === datasetId) || DATASETS[0];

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
                            <span className="hover:text-white cursor-pointer text-slate-400">Datasets</span>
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
                            variant="outline"
                            size="sm"
                            icon={Download}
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
                                return (
                                    <tr
                                        key={i}
                                        className={cn(
                                            "transition-colors group",
                                            "cursor-default hover:bg-slate-800/30"
                                        )}
                                    >
                                        <td className="px-3 border-r border-border/50 text-center py-3"><Checkbox id={`check-${i}`} className="border-slate-600 data-[state=checked]:bg-primary" /></td>
                                        {rowData.map((cell, idx) => (
                                            <td key={idx} className="px-4 whitespace-nowrap border-r border-border/50 py-3 relative">
                                                <span>{cell}</span>
                                            </td>
                                        ))}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// Generate static params for all available datasets
export async function generateStaticParams() {
    return DATASETS.map(dataset => ({
        id: dataset.id
    }));
}

export default function DatasetDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = React.use(params);

    return (
        <div className="h-full w-full">
            <DatasetTable datasetId={resolvedParams.id} />
        </div>
    );
}
