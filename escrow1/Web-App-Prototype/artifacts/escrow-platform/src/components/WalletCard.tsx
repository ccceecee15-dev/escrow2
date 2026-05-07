import React, { useState } from 'react';
import { Copy, CheckCircle2 } from 'lucide-react';
import { FrostedCard } from './FrostedCard';
import { cn } from '@/lib/utils';

interface WalletCardProps {
  title: string;
  address: string;
  balance?: number;
  currency?: string;
  className?: string;
}

export function WalletCard({ title, address, balance, currency = 'USDC', className }: WalletCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatAddress = (addr: string) => {
    if (addr.length < 12) return addr;
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <FrostedCard className={cn("p-4", className)}>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          {balance !== undefined && (
            <span className="text-sm font-bold text-foreground">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(balance)} <span className="text-xs font-normal text-muted-foreground">{currency}</span>
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between bg-black/20 rounded-lg p-2.5 border border-white/5">
          <code className="text-sm text-secondary-foreground font-mono">
            {formatAddress(address)}
          </code>
          <button
            onClick={handleCopy}
            className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-muted-foreground hover:text-foreground"
            title="Copy address"
            data-testid={`btn-copy-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </FrostedCard>
  );
}
