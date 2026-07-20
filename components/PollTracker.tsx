'use client';

import { GameState } from '@/types/game';
import { motion } from 'framer-motion';

const PollTracker = ({ state }: { state: GameState }) => {
  return (
    <div className="flex flex-col space-y-3 p-4 border-t border-border">
      <h2 className="font-mono text-xs uppercase tracking-widest text-secondary mb-1">Public Opinion</h2>
      
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-secondary mb-1">
          <span>Overall Approval</span>
          <span className="font-mono">{state.approvalRating}%</span>
        </div>
        <div className="w-full bg-border h-2 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${state.approvalRating}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-xs text-secondary mb-1">
          <span>MAGA Base</span>
          <span className="font-mono">{state.approvalByGroup.maga_base}%</span>
        </div>
        <div className="w-full bg-border h-2 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-accent"
            initial={{ width: 0 }}
            animate={{ width: `${state.approvalByGroup.maga_base}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
};

export default PollTracker;
