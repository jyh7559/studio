"use client";

import { MOCK_SAVED } from '@/lib/mock-data';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bookmark } from 'lucide-react';

export default function SavedPage() {
    return (
        <div className="animate-in">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-white">Saved Items</h2>
                    <p className="text-slate-400 text-sm">Your bookmarked signals and saved searches.</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_SAVED.map(item => (
                    <Card key={item.id} className="p-4 flex justify-between items-center group hover:border-primary/50">
                        <div className="flex items-center gap-4">
                            <Bookmark className="text-primary" size={20} />
                            <div>
                                <h3 className="font-medium text-white">{item.title}</h3>
                                <p className="text-sm text-slate-500">{item.meta}</p>
                            </div>
                        </div>
                        <div className="text-right">
                           <Badge variant={item.type === 'search' ? 'blue' : 'green'} >{item.type}</Badge>
                            <p className="text-xs text-slate-600 mt-2">{item.date}</p>
                        </div>
                    </Card>
                ))}
                 <Card className="border-dashed flex flex-col items-center justify-center text-center p-8">
                    <Bookmark size={24} className="text-slate-700 mb-2"/>
                    <h3 className="font-medium text-slate-400">No more saved items</h3>
                    <p className="text-sm text-slate-600">You can save signals and searches from the main feed.</p>
                </Card>
            </div>
        </div>
    );
}
