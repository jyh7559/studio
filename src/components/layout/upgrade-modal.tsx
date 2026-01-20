"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check, Crown } from 'lucide-react';
import { UPGRADE_FEATURES } from '@/lib/mock-data';

export const UpgradeModal = ({ isOpen, onClose, featureName }: { isOpen: boolean, onClose: () => void, featureName: string }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-background border border-purple-500/30 rounded-2xl max-w-md w-full p-8 shadow-[0_0_50px_rgba(124,58,237,0.2)] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500"></div>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-purple-500/30 text-purple-400">
                <Crown size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Unlock {featureName}</h3>
              <p className="text-slate-400">Upgrade to Pro to remove limits and access exclusive enterprise data.</p>
            </div>
            <div className="space-y-3 mb-8">
              {UPGRADE_FEATURES.map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="p-1 rounded-full bg-green-500/10 text-green-500"><Check size={12} /></div>
                  {feat}
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <Button variant="premium" size="lg" className="w-full h-12 text-base">Upgrade to Pro - $99/mo</Button>
              <Button variant="ghost" onClick={onClose} className="w-full">Maybe Later</Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
