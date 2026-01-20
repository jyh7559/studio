"use client";

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Signal } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Lock, Bookmark } from 'lucide-react';

export const SignalCard = ({ signal }: { signal: Signal }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
            "group relative bg-slate-900/50 border rounded-lg p-5 transition-all duration-300",
            signal.isLocked
                ? "border-purple-900/30 bg-purple-900/5 cursor-not-allowed"
                : "border-slate-800 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(43,167,177,0.1)]"
        )}
    >
        {signal.isLocked && (
            <div className="absolute inset-0 backdrop-blur-[2px] z-10 flex items-center justify-center rounded-lg">
                <div className="bg-background/90 border border-slate-700 px-4 py-2 rounded-full flex items-center gap-2 shadow-xl">
                    <Lock size={14} className="text-purple-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wide">Premium Insight</span>
                </div>
            </div>
        )}
        <div className={cn("flex justify-between items-start mb-3", signal.isLocked && "opacity-50 blur-[1px]")}>
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center font-bold text-primary">
                    {signal.company[0]}
                </div>
                <div>
                    <h4 className="font-semibold text-slate-100 text-sm">{signal.company}</h4>
                    <span className="text-xs text-slate-500">{signal.publishedAt} • {signal.sourceCount} sources</span>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <Badge variant={signal.confidence > 90 ? 'green' : 'blue'}>{signal.confidence}% Conf.</Badge>
                <button className="text-slate-500 hover:text-primary"><Bookmark size={16} /></button>
            </div>
        </div>
        <h3 className={cn("text-slate-200 font-medium mb-2 line-clamp-2 leading-snug", signal.isLocked && "opacity-50 blur-[1px]")}>
            {signal.title}
        </h3>
        <p className={cn("text-slate-400 text-sm mb-4 line-clamp-2", signal.isLocked && "opacity-50 blur-[1px]")}>
            {signal.summary}
        </p>
        <div className={cn("flex items-center gap-2 flex-wrap", signal.isLocked && "opacity-50 blur-[1px]")}>
            <Badge variant="purple">{signal.category.toUpperCase()}</Badge>
            {signal.amount && <Badge variant="green">{signal.amount}</Badge>}
            {signal.tags.map(t => <span key={t} className="text-xs text-slate-500">#{t}</span>)}
        </div>
    </motion.div>
);
