import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Zap, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { FrostedCard } from './FrostedCard';
import { cn } from '@/lib/utils';

interface RuleNodeProps {
  title: string;
  condition: string;
  action: string;
  type: 'milestone' | 'breach' | 'condition' | 'inspection';
  status?: 'active' | 'triggered' | 'inactive';
  delay?: number;
  className?: string;
}

export function RuleNode({ title, condition, action, type, status = 'active', delay = 0, className }: RuleNodeProps) {
  const icons = {
    milestone: CheckCircle2,
    breach: ShieldAlert,
    condition: Settings,
    inspection: Zap
  };
  
  const Icon = icons[type];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      className={className}
    >
      <FrostedCard className={cn(
        "p-4 border-l-4",
        status === 'triggered' ? "border-l-primary" : 
        status === 'active' ? "border-l-emerald-500" : "border-l-muted",
        status === 'inactive' && "opacity-60"
      )}>
        <div className="flex items-start gap-3">
          <div className={cn(
            "p-2 rounded-lg",
            type === 'breach' ? "bg-destructive/20 text-destructive" :
            type === 'inspection' ? "bg-amber-500/20 text-amber-500" :
            "bg-primary/20 text-primary"
          )}>
            <Icon className="h-4 w-4" />
          </div>
          
          <div className="flex-1 min-w-0 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-semibold text-foreground truncate">{title}</h4>
              <span className={cn(
                "text-xs px-2 py-0.5 rounded-full font-medium",
                status === 'triggered' ? "bg-primary/20 text-primary" :
                status === 'active' ? "bg-emerald-500/20 text-emerald-400" : "bg-muted text-muted-foreground"
              )}>
                {status.toUpperCase()}
              </span>
            </div>
            
            <div className="bg-black/20 rounded-md p-2.5 space-y-2 border border-white/5">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-muted-foreground font-mono uppercase w-8">IF</span>
                <code className="text-secondary-foreground flex-1 break-all bg-white/5 px-1.5 py-0.5 rounded">{condition}</code>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-muted-foreground font-mono uppercase w-8">THEN</span>
                <code className="text-primary flex-1 break-all bg-primary/10 px-1.5 py-0.5 rounded">{action}</code>
              </div>
            </div>
          </div>
        </div>
      </FrostedCard>
    </motion.div>
  );
}
