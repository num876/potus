'use client';

import { motion } from 'framer-motion';
import { NewsItem } from '@/types/game';

const TickerBar = ({ items }: { items: NewsItem[] }) => {
  return (
    <div className="w-full h-10 bg-surface border-b border-border flex items-center overflow-hidden whitespace-nowrap px-4 shrink-0">
      <div className="text-secondary font-mono text-sm mr-4 shrink-0 font-bold tracking-widest uppercase">
        Live Wire
      </div>
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <motion.div
          className="flex space-x-12 absolute whitespace-nowrap"
          animate={{ x: [0, -2000] }}
          transition={{ ease: 'linear', duration: 30, repeat: Infinity }}
        >
          {items.map((item, i) => (
            <div key={`${item.id}-${i}`} className="flex items-center space-x-2 font-mono text-sm">
              <span className={`font-bold ${
                item.source === 'Fox News' ? 'text-red-500' :
                item.source === 'CNN' ? 'text-blue-500' :
                item.source === 'Truth Social' ? 'text-accent' :
                item.source === 'NYT' ? 'text-gray-400' : 'text-white'
              }`}>
                {item.source}
              </span>
              {item.urgency === 'breaking' && (
                <span className="bg-accent text-background px-1 py-0.5 text-xs font-bold uppercase animate-pulse">
                  Breaking
                </span>
              )}
              <span className={item.urgency === 'breaking' ? 'text-accent font-semibold' : 'text-secondary'}>
                {item.headline}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TickerBar;
