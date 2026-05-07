import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';
import { FrostedCard } from './FrostedCard';
import { cn } from '@/lib/utils';

interface MilestoneCardProps {
  title: string;
  progress: number;
  status: 'pending' | 'completed' | 'failed' | 'in_progress';
  onApprove?: () => void;
  onReject?: () => void;
  canAction?: boolean;
  delay?: number;
  className?: string;
}

export function MilestoneCard({ 
  title, 
  progress, 
  status, 
  onApprove, 
  onReject, 
  canAction = false,
  delay = 0,
  className 
}: MilestoneCardProps) {
  
  const statusConfig = {
    pending: { icon: Clock, color: 'text-muted-foreground', bg: 'bg-muted/50', label: 'Pending' },
    in_progress: { icon: AlertCircle, color: 'text-blue-400', bg: 'bg-blue-500/20', label: 'In Progress' },
    completed: { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/20', label: 'Completed' },
    failed: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/20', label: 'Failed' },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className={className}
    >
      <FrostedCard className="p-5 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-full", config.bg, config.color)}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">{title}</h4>
              <span className={cn("text-xs font-medium", config.color)}>{config.label}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-foreground">{progress}%</span>
          </div>
        </div>
        
        <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
          <motion.div 
            className={cn(
              "h-full rounded-full",
              status === 'completed' ? "bg-emerald-400" :
              status === 'failed' ? "bg-destructive" : "bg-primary"
            )}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: delay + 0.2 }}
          />
        </div>

        {canAction && status !== 'completed' && (
          <div className="flex gap-3 pt-2">
            <button 
              onClick={onReject}
              className="flex-1 py-2 text-sm font-medium rounded-lg border border-destructive/50 text-destructive hover:bg-destructive/10 transition-colors"
              data-testid={`btn-reject-${title.replace(/\s+/g, '-').toLowerCase()}`}
            >
              Reject
            </button>
            <button 
              onClick={onApprove}
              className="flex-1 py-2 text-sm font-medium rounded-lg bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30 transition-colors"
              data-testid={`btn-approve-${title.replace(/\s+/g, '-').toLowerCase()}`}
            >
              Approve
            </button>
          </div>
        )}
      </FrostedCard>
    </motion.div>
  );
}
