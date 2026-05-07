import React from 'react';
import { cn } from '@/lib/utils';

type StatusType = 'Draft' | 'Active' | 'Funded' | 'Awaiting Inspection' | 'Released' | 'Breached';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig: Record<StatusType, { bg: string; text: string; dot: string }> = {
    'Draft': { bg: 'bg-muted/50', text: 'text-muted-foreground', dot: 'bg-muted-foreground' },
    'Active': { bg: 'bg-blue-500/20', text: 'text-blue-300', dot: 'bg-blue-400' },
    'Funded': { bg: 'bg-emerald-500/20', text: 'text-emerald-300', dot: 'bg-emerald-400' },
    'Awaiting Inspection': { bg: 'bg-amber-500/20', text: 'text-amber-300', dot: 'bg-amber-400' },
    'Released': { bg: 'bg-primary/20', text: 'text-primary-foreground', dot: 'bg-primary' },
    'Breached': { bg: 'bg-destructive/20', text: 'text-destructive-foreground', dot: 'bg-destructive' },
  };

  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-white/5 backdrop-blur-sm",
        config.bg,
        config.text,
        className
      )}
      data-testid={`status-${status.toLowerCase().replace(' ', '-')}`}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", config.dot)} />
      {status}
    </span>
  );
}
