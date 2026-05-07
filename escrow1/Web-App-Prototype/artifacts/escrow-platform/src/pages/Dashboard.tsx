import React from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { FrostedCard } from '@/components/FrostedCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useAppContext } from '@/context/AppContext';
import { mockContracts, mockActivities } from '@/lib/mockData';
import {
  Upload, Users, SearchCheck, Send, ArrowRight,
  CheckCircle2, Clock, AlertTriangle, DollarSign,
  Building2, Wallet, Banknote, ShieldCheck, FileText,
  ChevronRight, TrendingUp, Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

// ── Seller Dashboard ──────────────────────────────────────────────────────────
function SellerDashboard() {
  const [, setLocation] = useLocation();
  const { contractDeployed, onboardedParties, escrowFunded, inspectionApproved } = useAppContext();

  const bankOnboarded = onboardedParties.some(p => p.role === 'bank');
  const buyerOnboarded = onboardedParties.some(p => p.role === 'buyer');

  const steps = [
    { label: 'Upload & Extract Contract',  href: '/upload',     done: contractDeployed,    icon: Upload },
    { label: 'Configure Rule Engine',      href: '/rules',      done: contractDeployed,    icon: FileText },
    { label: 'Onboard Bank & Buyer',       href: '/onboard',    done: bankOnboarded && buyerOnboarded, icon: Users },
    { label: 'Buyer Funds Escrow',         href: '/funding',    done: escrowFunded,        icon: Wallet },
    { label: 'Auditor Inspects Milestones',href: '/inspection', done: inspectionApproved,  icon: SearchCheck },
    { label: 'Bank Releases Funds',        href: '/release',    done: false,               icon: Send },
  ];

  const nextStep = steps.findIndex(s => !s.done);

  const activeContracts = mockContracts.filter(c => ['Active','Funded','Awaiting Inspection'].includes(c.status));

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Developer Dashboard</h1>
        <p className="text-[12px] text-white/40 mt-0.5">Manage your escrow projects and onboard parties.</p>
      </div>

      {/* Flow stepper */}
      <FrostedCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-sm font-semibold text-white/80">Escrow Workflow</h2>
          {nextStep >= 0 && (
            <button
              onClick={() => setLocation(steps[nextStep].href)}
              className="flex items-center gap-1.5 text-[11px] font-semibold text-violet-400 hover:text-violet-300 transition-colors"
            >
              Continue <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
        <div className="space-y-2">
          {steps.map((step, i) => {
            const isNext = i === nextStep;
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                onClick={() => setLocation(step.href)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg border cursor-pointer transition-all',
                  step.done
                    ? 'bg-emerald-500/5 border-emerald-500/15 opacity-60'
                    : isNext
                    ? 'bg-violet-500/10 border-violet-500/25 hover:bg-violet-500/15'
                    : 'bg-white/[0.02] border-white/[0.05] opacity-40 pointer-events-none'
                )}
              >
                <div className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[11px] font-bold',
                  step.done ? 'bg-emerald-500/20 text-emerald-400' : isNext ? 'bg-violet-500/20 text-violet-400' : 'bg-white/5 text-white/30'
                )}>
                  {step.done ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <Icon className={cn('w-3.5 h-3.5 shrink-0', step.done ? 'text-emerald-400' : isNext ? 'text-violet-400' : 'text-white/20')} />
                <span className={cn('text-[12px] font-medium flex-1', step.done ? 'text-emerald-300' : isNext ? 'text-white' : 'text-white/30')}>
                  {step.label}
                </span>
                {isNext && <span className="text-[10px] text-violet-400 font-semibold uppercase tracking-wider">Up next</span>}
                {step.done && <span className="text-[10px] text-emerald-400 font-medium">Done</span>}
              </div>
            );
          })}
        </div>
      </FrostedCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Active contracts */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-sm font-semibold text-white/60">Active Projects</h2>
          {activeContracts.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setLocation(`/contract/${c.id}`)}
              className="flex items-center gap-4 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/20 flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4 text-violet-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-white/80 truncate">{c.title}</p>
                <p className="text-[11px] text-white/35 truncate">{c.propertyAddress}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[12px] font-bold text-white/70">{fmt(c.escrowAmount)}</p>
                <StatusBadge status={c.status as any} />
              </div>
              <ChevronRight className="w-4 h-4 text-white/20 shrink-0" />
            </motion.div>
          ))}
        </div>

        {/* Activity */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-white/60">Recent Activity</h2>
          <FrostedCard className="p-4 space-y-3">
            {mockActivities.slice(0, 4).map((a, i) => (
              <div key={a.id} className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold text-white/70">{a.title}</p>
                  <p className="text-[10px] text-white/30">{a.description}</p>
                  <p className="text-[10px] text-white/20 mt-0.5">{a.timestamp}</p>
                </div>
              </div>
            ))}
          </FrostedCard>
        </div>
      </div>
    </div>
  );
}

// ── Buyer Dashboard ───────────────────────────────────────────────────────────
function BuyerDashboard() {
  const [, setLocation] = useLocation();
  const { escrowFunded, inspectionApproved } = useAppContext();

  const contract = mockContracts[2]; // Funded development contract

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Buyer Portal</h1>
        <p className="text-[12px] text-white/40 mt-0.5">You have been onboarded to the following escrow contract.</p>
      </div>

      {/* Contract summary */}
      <FrostedCard className="p-6">
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-sm font-semibold text-white/90">{contract.title}</h2>
              <StatusBadge status={contract.status as any} />
            </div>
            <p className="text-[11px] text-white/35">{contract.propertyAddress}</p>
          </div>
          <span className="text-[10px] font-mono text-white/25">{contract.id}</span>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Escrow Amount', value: fmt(contract.escrowAmount), icon: DollarSign, color: 'text-cyan-400' },
            { label: 'Developer', value: contract.sellerName, icon: Building2, color: 'text-violet-400' },
            { label: 'SLA Period', value: `${contract.slaDays} days`, icon: Clock, color: 'text-amber-400' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="px-3 py-3 rounded-lg bg-white/[0.03] border border-white/[0.05]">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Icon className={cn('w-3 h-3', color)} />
                <p className="text-[10px] text-white/30 uppercase tracking-wider">{label}</p>
              </div>
              <p className="text-[12px] font-bold text-white/80">{value}</p>
            </div>
          ))}
        </div>

        {/* Steps for buyer */}
        <div className="space-y-2">
          {[
            { label: 'Invited by Developer', done: true, desc: 'You were onboarded to this escrow.' },
            { label: 'Fund Escrow Account', done: escrowFunded, desc: `Deposit ${fmt(contract.escrowAmount)} USDC into escrow.`, action: '/funding' },
            { label: 'Await Auditor Inspection', done: inspectionApproved, desc: 'Inspector verifies construction milestones.' },
            { label: 'Funds Released to Developer', done: false, desc: 'Bank disbursed upon verified completion.' },
          ].map((s, i) => (
            <div
              key={s.label}
              onClick={() => s.action && !s.done && setLocation(s.action)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all',
                s.done ? 'bg-emerald-500/5 border-emerald-500/15' :
                s.action ? 'bg-cyan-500/10 border-cyan-500/25 cursor-pointer hover:bg-cyan-500/15' :
                'bg-white/[0.02] border-white/[0.04] opacity-40'
              )}
            >
              <div className={cn('w-5 h-5 rounded-full flex items-center justify-center shrink-0',
                s.done ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-white/20')}>
                {s.done ? <CheckCircle2 className="w-3 h-3" /> : <span className="text-[10px]">{i + 1}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn('text-[12px] font-medium', s.done ? 'text-emerald-300' : s.action ? 'text-white' : 'text-white/30')}>{s.label}</p>
                <p className="text-[10px] text-white/30">{s.desc}</p>
              </div>
              {s.action && !s.done && <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
            </div>
          ))}
        </div>
      </FrostedCard>

      <div className="grid grid-cols-2 gap-4">
        <FrostedCard className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Lock className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white/80">Escrow Status</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className={cn('w-2 h-2 rounded-full', escrowFunded ? 'bg-emerald-400' : 'bg-amber-400')} />
            <span className="text-[12px] text-white/60">{escrowFunded ? 'Funded & Locked' : 'Awaiting your deposit'}</span>
          </div>
        </FrostedCard>
        <FrostedCard className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-violet-400" />
            <h3 className="text-sm font-semibold text-white/80">Construction Progress</h3>
          </div>
          <div className="w-full h-1.5 bg-black/30 rounded-full overflow-hidden">
            <div className="h-full bg-violet-500 rounded-full" style={{ width: '65%' }} />
          </div>
          <p className="text-[11px] text-white/35 mt-2">65% — Framing Inspection complete</p>
        </FrostedCard>
      </div>
    </div>
  );
}

// ── Bank Dashboard ────────────────────────────────────────────────────────────
function BankDashboard() {
  const [, setLocation] = useLocation();
  const { escrowFunded, inspectionApproved } = useAppContext();

  const escrowAccounts = [
    { id: 'CTR-9011-C', title: 'Riverfront Development Phase 1', amount: 8500000, status: 'Funded', buyer: 'Texas Capital Partners' },
    { id: 'CTR-5544-D', title: 'Suburban Retail Park', amount: 3200000, status: 'Awaiting Inspection', buyer: 'Retail Investments Group' },
    { id: 'CTR-3321-E', title: 'Luxury Condo Bulk Purchase', amount: 12500000, status: 'Released', buyer: 'Global Wealth Fund' },
  ];

  const totalInCustody = escrowAccounts.filter(e => e.status !== 'Released').reduce((a, e) => a + e.amount, 0);

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Bank / Escrow Officer</h1>
        <p className="text-[12px] text-white/40 mt-0.5">Oversee escrow accounts and authorise fund disbursements.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total in Custody', value: fmt(totalInCustody), icon: Lock, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Active Accounts', value: '2', icon: Banknote, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
          { label: 'Pending Release', value: inspectionApproved ? '1' : '0', icon: Send, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <FrostedCard key={label} className="p-5">
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center mb-3', bg)}>
              <Icon className={cn('w-4 h-4', color)} />
            </div>
            <p className="text-xl font-bold text-white/90">{value}</p>
            <p className="text-[11px] text-white/35 mt-0.5">{label}</p>
          </FrostedCard>
        ))}
      </div>

      {/* Release action */}
      {inspectionApproved && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <FrostedCard className="p-5 border-amber-500/25 bg-amber-500/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-amber-300">Action Required — Fund Release</p>
                  <p className="text-[11px] text-white/40">Auditor has approved all milestones for CTR-9011-C. Ready to disburse.</p>
                </div>
              </div>
              <button
                onClick={() => setLocation('/release')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[12px] font-semibold hover:bg-amber-500/30 transition-colors"
              >
                Release Funds <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </FrostedCard>
        </motion.div>
      )}

      {/* Escrow accounts table */}
      <div>
        <h2 className="text-sm font-semibold text-white/60 mb-3">Escrow Accounts</h2>
        <div className="space-y-2">
          {escrowAccounts.map((acc, i) => (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center gap-4 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] cursor-pointer transition-colors"
              onClick={() => setLocation('/funding')}
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center shrink-0">
                <Banknote className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-white/80 truncate">{acc.title}</p>
                <p className="text-[11px] text-white/30">Buyer: {acc.buyer}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[12px] font-bold text-white/70">{fmt(acc.amount)}</p>
                <StatusBadge status={acc.status as any} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Auditor Dashboard ─────────────────────────────────────────────────────────
function AuditorDashboard() {
  const [, setLocation] = useLocation();
  const { inspectionApproved } = useAppContext();

  const pendingInspections = [
    { id: 'CTR-9011-C', title: 'Riverfront Development Phase 1', milestone: 'Framing Inspection', due: 'Dec 01, 2024', urgency: 'high' },
    { id: 'CTR-5544-D', title: 'Suburban Retail Park', milestone: 'Final Signoff', due: 'Oct 10, 2024', urgency: 'medium' },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Inspector / Auditor</h1>
        <p className="text-[12px] text-white/40 mt-0.5">Verify construction milestones and issue completion reports.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Pending Inspections', value: inspectionApproved ? '0' : '2', icon: SearchCheck, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Approved This Month', value: '5', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Reports Issued', value: '18', icon: FileText, color: 'text-violet-400', bg: 'bg-violet-500/10' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <FrostedCard key={label} className="p-5">
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center mb-3', bg)}>
              <Icon className={cn('w-4 h-4', color)} />
            </div>
            <p className="text-xl font-bold text-white/90">{value}</p>
            <p className="text-[11px] text-white/35 mt-0.5">{label}</p>
          </FrostedCard>
        ))}
      </div>

      {/* Pending inspections */}
      <div>
        <h2 className="text-sm font-semibold text-white/60 mb-3">Pending Inspections</h2>
        {inspectionApproved ? (
          <FrostedCard className="p-6 text-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-white/60">All milestones approved</p>
            <p className="text-[11px] text-white/30 mt-1">Fund release has been triggered for the Bank to authorise.</p>
          </FrostedCard>
        ) : (
          <div className="space-y-3">
            {pendingInspections.map((insp, i) => (
              <motion.div
                key={insp.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 px-4 py-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] cursor-pointer transition-colors"
                onClick={() => setLocation('/inspection')}
              >
                <div className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                  insp.urgency === 'high' ? 'bg-red-500/15 border border-red-500/20' : 'bg-amber-500/10 border border-amber-500/15'
                )}>
                  <ShieldCheck className={cn('w-4 h-4', insp.urgency === 'high' ? 'text-red-400' : 'text-amber-400')} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-white/80">{insp.title}</p>
                  <p className="text-[11px] text-white/35">Milestone: {insp.milestone}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] text-white/40">Due {insp.due}</p>
                  <span className={cn('text-[10px] font-semibold uppercase', insp.urgency === 'high' ? 'text-red-400' : 'text-amber-400')}>
                    {insp.urgency === 'high' ? 'Urgent' : 'Pending'}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-white/20 shrink-0" />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Regulator note */}
      <FrostedCard className="p-4 border-violet-500/15 bg-violet-500/5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-[12px] font-semibold text-violet-300">Regulator-Approved Inspector</p>
            <p className="text-[11px] text-white/35 mt-0.5">
              Your inspector credentials have been verified by the regulatory authority. All issued reports are digitally signed and immutably recorded on-chain.
            </p>
          </div>
        </div>
      </FrostedCard>
    </div>
  );
}

// ── Entry point ───────────────────────────────────────────────────────────────
export default function Dashboard() {
  const { selectedRole } = useAppContext();

  return (
    <Layout>
      {selectedRole === 'seller'  && <SellerDashboard />}
      {selectedRole === 'buyer'   && <BuyerDashboard />}
      {selectedRole === 'bank'    && <BankDashboard />}
      {selectedRole === 'auditor' && <AuditorDashboard />}
      {!selectedRole && <SellerDashboard />}
    </Layout>
  );
}
