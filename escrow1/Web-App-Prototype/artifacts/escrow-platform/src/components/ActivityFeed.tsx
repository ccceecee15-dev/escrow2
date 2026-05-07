import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { FrostedCard } from './FrostedCard';
import { cn } from '@/lib/utils';
import { mockActivities } from '@/lib/mockData';

export function ActivityFeed({ className }: { className?: string }) {
  return (
    <FrostedCard className={cn("p-6 flex flex-col h-full", className)}>
      <div className="flex items-center gap-2 mb-6">
        <Activity className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-lg">Recent Activity</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-6">
        {mockActivities.map((activity, index) => (
          <motion.div 
            key={activity.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative flex gap-4"
          >
            {index !== mockActivities.length - 1 && (
              <div className="absolute left-2.5 top-8 -bottom-6 w-px bg-border" />
            )}
            <div className="mt-1 h-5 w-5 rounded-full border border-primary/30 bg-primary/10 flex shrink-0 items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
            </div>
            <div className="flex flex-col">
              <div className="flex justify-between items-center gap-4">
                <span className="text-sm font-medium text-foreground">{activity.title}</span>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.timestamp}</span>
              </div>
              <p className="text-sm text-muted-foreground/80 mt-1">{activity.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </FrostedCard>
  );
}
