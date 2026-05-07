import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimelineItemProps {
  title: string;
  description: string;
  timestamp: string;
  icon: LucideIcon;
  isLast?: boolean;
  isActive?: boolean;
  delay?: number;
}

export function TimelineItem({ 
  title, 
  description, 
  timestamp, 
  icon: Icon, 
  isLast = false, 
  isActive = false,
  delay = 0 
}: TimelineItemProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay, type: "spring" }}
      className="relative flex gap-4 pb-8"
    >
      {!isLast && (
        <div className="absolute left-5 top-10 -bottom-2 w-px bg-border/50" />
      )}
      
      <div className={cn(
        "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-sm",
        isActive 
          ? "bg-primary/20 border-primary/50 text-primary" 
          : "bg-muted/50 border-white/10 text-muted-foreground"
      )}>
        <Icon className="h-5 w-5" />
      </div>
      
      <div className="flex flex-col gap-1 pt-2">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium text-foreground">{title}</h4>
          <span className="text-xs text-muted-foreground">{timestamp}</span>
        </div>
        <p className="text-sm text-muted-foreground/80">{description}</p>
      </div>
    </motion.div>
  );
}
