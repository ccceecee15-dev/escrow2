import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Box, ExternalLink, Copy, CheckCircle2 } from 'lucide-react';
import { FrostedCard } from './FrostedCard';
import { cn } from '@/lib/utils';

interface BlockchainRecordProps {
  hash: string;
  blockNumber: number;
  timestamp: string;
  type: string;
  delay?: number;
  className?: string;
}

export function BlockchainRecord({ hash, blockNumber, timestamp, type, delay = 0, className }: BlockchainRecordProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatHash = (h: string) => {
    if (h.length < 16) return h;
    return `${h.substring(0, 8)}...${h.substring(h.length - 6)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className={className}
    >
      <FrostedCard className="p-4 flex items-center justify-between group hover:bg-white/5 transition-colors">
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-full bg-secondary/20 text-secondary">
            <Box className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">{type}</span>
              <span className="text-xs text-muted-foreground">Block {blockNumber}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <code className="text-xs text-muted-foreground font-mono">
                {formatHash(hash)}
              </code>
              <button 
                onClick={handleCopy}
                className="text-muted-foreground hover:text-foreground transition-colors"
                title="Copy Hash"
              >
                {copied ? <CheckCircle2 className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <span className="text-xs text-muted-foreground">{new Date(timestamp).toLocaleString()}</span>
          <button className="text-xs text-secondary hover:text-secondary-foreground flex items-center gap-1 transition-colors">
            View on Explorer <ExternalLink className="h-3 w-3" />
          </button>
        </div>
      </FrostedCard>
    </motion.div>
  );
}
