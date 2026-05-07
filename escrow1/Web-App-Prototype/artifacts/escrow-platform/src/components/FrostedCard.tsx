import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FrostedCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export function FrostedCard({ children, className, hoverEffect = false, ...props }: FrostedCardProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-card/60 backdrop-blur-xl border border-black/[0.07] dark:border-white/10 shadow-lg shadow-black/10 dark:shadow-black/20",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/[0.02] dark:from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
