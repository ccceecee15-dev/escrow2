import React from 'react';
import { Layout } from '@/components/Layout';
import { TimelineItem } from '@/components/TimelineItem';
import { BlockchainRecord } from '@/components/BlockchainRecord';
import { FrostedCard } from '@/components/FrostedCard';
import { Filter, FileText, CheckCircle, AlertTriangle, ShieldCheck, Box } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Audit() {
  const auditEvents = [
    { type: 'Creation', title: 'Contract Deployed', desc: 'Smart contract initialized on blockchain.', time: 'Oct 01, 2024 10:30 AM', icon: FileText, hash: '0x8f2a...3c91', block: 18452109 },
    { type: 'Funding', title: 'Buyer Deposit', desc: '$4,500,000 USDC deposited to escrow.', time: 'Oct 02, 2024 02:15 PM', icon: Box, hash: '0x4a1c...9f22', block: 18460012 },
    { type: 'Inspection', title: 'Milestone 1 Approved', desc: 'Inspector marked M1 as complete.', time: 'Oct 15, 2024 09:45 AM', icon: ShieldCheck, hash: '0x7b3d...1e44', block: 18510555 },
    { type: 'Inspection', title: 'Milestone 2 Failed', desc: 'SLA violation flagged automatically.', time: 'Oct 20, 2024 11:20 AM', icon: AlertTriangle, hash: '0x2c5e...8a11', block: 18550101, isWarning: true },
    { type: 'Inspection', title: 'Milestone 2 Resolved', desc: 'Inspector overrode failure state.', time: 'Oct 22, 2024 04:30 PM', icon: ShieldCheck, hash: '0x9d1f...3b77', block: 18575000 },
    { type: 'Release', title: 'Funds Released', desc: 'Full amount transferred to seller.', time: 'Nov 01, 2024 10:00 AM', icon: CheckCircle, hash: '0x1e3a...5c88', block: 18650123 },
  ];

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Immutable Audit Trail</h1>
            <p className="text-muted-foreground mt-1">Cryptographically verified record of all actions.</p>
          </div>
          <button className="px-4 py-2 rounded-lg bg-black/20 border border-white/10 hover:bg-white/5 transition-colors font-medium text-sm flex items-center gap-2 w-fit">
            <Filter className="w-4 h-4" /> Filter Events
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 pl-4 pt-4">
            <h3 className="font-semibold text-lg mb-6">Action Timeline</h3>
            <div className="ml-2">
              {auditEvents.map((ev, i) => (
                <TimelineItem 
                  key={i}
                  title={ev.title}
                  description={ev.desc}
                  timestamp={ev.time.split(' ')[0]}
                  icon={ev.icon}
                  isLast={i === auditEvents.length - 1}
                  isActive={i === auditEvents.length - 1}
                  delay={i * 0.1}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <h3 className="font-semibold text-lg">Blockchain Evidence</h3>
            <div className="space-y-4">
              {auditEvents.map((ev, i) => (
                <FrostedCard key={i} className={cn("p-0 overflow-hidden", ev.isWarning && "border-amber-500/30")}>
                  <div className={cn("px-4 py-2 border-b border-white/5 text-xs font-medium uppercase tracking-wider flex items-center gap-2", 
                    ev.isWarning ? "bg-amber-500/10 text-amber-500" : "bg-black/20 text-muted-foreground"
                  )}>
                    {ev.type}
                  </div>
                  <BlockchainRecord 
                    hash={ev.hash}
                    blockNumber={ev.block}
                    timestamp={ev.time}
                    type={ev.title}
                    delay={i * 0.1}
                    className="!bg-transparent border-0 rounded-none shadow-none"
                  />
                </FrostedCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
