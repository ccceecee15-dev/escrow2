import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { FrostedCard } from './FrostedCard';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnimatedMetricCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  delay?: number;
  className?: string;
}

export function AnimatedMetricCard({
  title,
  value,
  prefix = '',
  suffix = '',
  icon: Icon,
  trend,
  trendLabel,
  delay = 0,
  className
}: AnimatedMetricCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const duration = 1500; // 1.5s
      
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // Easing function: easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        
        setDisplayValue(easeProgress * value);
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
        }
      };
      
      const timeout = setTimeout(() => {
        window.requestAnimationFrame(step);
      }, delay * 1000);
      
      return () => clearTimeout(timeout);
    }
  }, [isInView, value, delay]);

  const formattedValue = value > 1000 
    ? new Intl.NumberFormat('en-US', { maximumFractionDigits: value > 1000000 ? 1 : 0 }).format(displayValue)
    : Math.round(displayValue).toString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
    >
      <FrostedCard className={cn("p-6", className)} hoverEffect>
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight text-foreground">
                {prefix}{formattedValue}{suffix}
              </span>
            </div>
          </div>
          <div className="p-3 bg-primary/10 rounded-xl text-primary">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        
        {(trend !== undefined) && (
          <div className="mt-4 flex items-center text-sm">
            <span className={cn(
              "font-medium flex items-center",
              trend > 0 ? "text-emerald-400" : trend < 0 ? "text-destructive" : "text-muted-foreground"
            )}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
            {trendLabel && (
              <span className="ml-2 text-muted-foreground/70">{trendLabel}</span>
            )}
          </div>
        )}
      </FrostedCard>
    </motion.div>
  );
}
