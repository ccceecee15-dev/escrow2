import React from 'react';
import { useRoute, Link, useLocation } from 'wouter';
import { Layout } from '@/components/Layout';
import { FrostedCard } from '@/components/FrostedCard';
import { StatusBadge } from '@/components/StatusBadge';
import { MilestoneCard } from '@/components/MilestoneCard';
import { TimelineItem } from '@/components/TimelineItem';
import { BlockchainRecord } from '@/components/BlockchainRecord';
import { RuleNode } from '@/components/RuleNode';
import { mockContracts } from '@/lib/mockData';
import { Building2, UserCircle, ShieldCheck, MapPin, Calendar, Clock, DollarSign, ExternalLink, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ContractDetail() {
  const [, params] = useRoute('/contract/:id');
  const [, setLocation] = useLocation();
  const id = params?.id;
  
  const contract = mockContracts.find(c => c.id === id) || mockContracts[0];

  return (
    <Layout>
      <div className="space-y-6 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-foreground">{contract.title}</h1>
              <StatusBadge status={contract.status as any} />
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1 font-mono"><ExternalLink className="w-4 h-4" /> {contract.id}</span>
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {contract.propertyAddress}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/funding" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors font-medium text-sm">
              View Funding
            </Link>
            <Link href="/inspection" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity font-medium text-sm">
              Review Milestones
            </Link>
          </div>
        </div>

        {/* Progress Bar */}
        <FrostedCard className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Escrow Progress</h3>
            <span className="text-sm text-muted-foreground">Est. Closing: {new Date(contract.dueDate).toLocaleDateString()}</span>
          </div>
          <div className="relative pt-2">
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-black/40">
              <div style={{ width: "45%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary"></div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground font-medium px-1">
              <span>Draft</span>
              <span>Funded</span>
              <span className="text-primary">In Progress</span>
              <span>Review</span>
              <span>Released</span>
            </div>
          </div>
        </FrostedCard>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Key Terms */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <FrostedCard className="p-4 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-xs font-medium uppercase">Amount</span>
                </div>
                <span className="text-xl font-bold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(contract.escrowAmount)}</span>
              </FrostedCard>
              <FrostedCard className="p-4 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-medium uppercase">Due Date</span>
                </div>
                <span className="text-lg font-bold">{new Date(contract.dueDate).toLocaleDateString()}</span>
              </FrostedCard>
              <FrostedCard className="p-4 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-medium uppercase">SLA</span>
                </div>
                <span className="text-lg font-bold">{contract.slaDays} Days</span>
              </FrostedCard>
              <FrostedCard className="p-4 flex flex-col justify-center border border-destructive/20 bg-destructive/5">
                <div className="flex items-center gap-2 text-destructive/80 mb-1">
                  <span className="text-xs font-medium uppercase">Penalty</span>
                </div>
                <span className="text-lg font-bold text-destructive">{contract.penaltyPercent}%</span>
              </FrostedCard>
            </div>

            {/* Milestones */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">Milestones</h3>
              </div>
              <div className="space-y-4">
                {contract.milestones.map((m, i) => (
                  <MilestoneCard 
                    key={m.id} 
                    title={m.title} 
                    progress={m.progress} 
                    status={m.status as any} 
                    delay={i * 0.1} 
                  />
                ))}
              </div>
            </div>

            {/* Active Rules */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">Active Smart Rules</h3>
                <Link href="/rules" className="text-sm text-primary hover:underline flex items-center gap-1">
                  View Logic <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {contract.rules.map((r, i) => (
                  <RuleNode 
                    key={r.id} 
                    title={`Rule ${i+1}`} 
                    condition={r.condition} 
                    action={r.action} 
                    type={r.type as any} 
                  />
                ))}
              </div>
            </div>
            
            {/* Blockchain Records */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">On-Chain Evidence</h3>
                <Link href="/audit" className="text-sm text-primary hover:underline flex items-center gap-1">
                  Full Audit <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {contract.blockchainRecords.length > 0 ? contract.blockchainRecords.map((r, i) => (
                  <BlockchainRecord 
                    key={i} 
                    hash={r.hash} 
                    blockNumber={r.blockNumber} 
                    timestamp={r.timestamp} 
                    type={r.type} 
                    delay={i * 0.1}
                  />
                )) : (
                  <FrostedCard className="p-6 text-center text-muted-foreground text-sm">
                    No on-chain records yet. Contract is in draft state.
                  </FrostedCard>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Parties */}
            <FrostedCard className="p-6">
              <h3 className="font-semibold mb-4">Involved Parties</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 text-secondary flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{contract.sellerName}</p>
                    <p className="text-xs text-muted-foreground">Seller / Developer</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                    <UserCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{contract.buyerName}</p>
                    <p className="text-xs text-muted-foreground">Buyer</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 opacity-60">
                  <div className="w-10 h-10 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Pending Assignment</p>
                    <p className="text-xs text-muted-foreground">Auditor / Inspector</p>
                  </div>
                </div>
              </div>
            </FrostedCard>

            {/* Lifecycle Timeline */}
            <FrostedCard className="p-6">
              <h3 className="font-semibold mb-6">Contract Lifecycle</h3>
              <div className="ml-2">
                <TimelineItem 
                  title="Draft Created" 
                  description="Initial contract uploaded and parsed." 
                  timestamp={new Date(contract.createdAt).toLocaleDateString()} 
                  icon={ExternalLink} 
                  isActive={false}
                />
                <TimelineItem 
                  title="Rules Generated" 
                  description="Smart contract logic applied." 
                  timestamp="Pending" 
                  icon={ExternalLink} 
                  isActive={true}
                />
                <TimelineItem 
                  title="Escrow Funded" 
                  description="Awaiting buyer deposit." 
                  timestamp="Pending" 
                  icon={ExternalLink} 
                  isActive={false}
                />
                <TimelineItem 
                  title="Inspections Complete" 
                  description="All milestones approved." 
                  timestamp="Pending" 
                  icon={ExternalLink} 
                  isActive={false}
                />
                <TimelineItem 
                  title="Funds Released" 
                  description="Escrow successfully closed." 
                  timestamp="Pending" 
                  icon={ExternalLink} 
                  isActive={false}
                  isLast={true}
                />
              </div>
            </FrostedCard>
          </div>
        </div>
      </div>
    </Layout>
  );
}
