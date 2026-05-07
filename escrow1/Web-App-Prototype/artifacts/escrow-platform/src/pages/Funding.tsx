import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { FrostedCard } from '@/components/FrostedCard';
import { WalletCard } from '@/components/WalletCard';
import { ArrowRight, Lock, CheckCircle2, ChevronRight, Banknote, Info } from 'lucide-react';
import { useLocation } from 'wouter';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export default function Funding() {
  const [, setLocation] = useLocation();
  const { selectedRole, setEscrowFunded, onboardedParties } = useAppContext();
  const [fundingState, setFundingState] = useState<'idle' | 'transferring' | 'locked'>('idle');
  const [progress, setProgress] = useState(0);

  const isBuyer = selectedRole === 'buyer';
  const isBank  = selectedRole === 'bank';

  const bank = onboardedParties.find(p => p.role === 'bank');

  const handleFund = () => {
    setFundingState('transferring');
    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setFundingState('locked');
          setEscrowFunded(true);
        }, 500);
      }
    }, 50);
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6 pb-10">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            {isBank ? 'Escrow Accounts' : 'Fund Escrow'}
          </h1>
          <p className="text-[12px] text-white/40 mt-0.5">
            {isBuyer
              ? 'Deposit funds into the secure smart contract held by the Bank / Escrow Officer.'
              : isBank
              ? 'Manage escrow accounts. Funds are held in custody until the Auditor approves all milestones.'
              : 'Buyer deposits funds into the smart contract, held in escrow by the Bank.'}
          </p>
        </div>

        {/* Role context banner */}
        {isBank && (
          <FrostedCard className="p-4 border-emerald-500/20 bg-emerald-500/5">
            <div className="flex items-start gap-3">
              <Info className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <p className="text-[11px] text-white/50 leading-relaxed">
                <span className="text-emerald-300 font-semibold">Bank / Escrow Officer view.</span>{' '}
                You hold the escrow funds in custody. Funds are released only after the Auditor verifies all construction milestones.
                No action required at this stage — await the Auditor's sign-off before proceeding to Fund Release.
              </p>
            </div>
          </FrostedCard>
        )}

        {/* Transfer visualisation */}
        <div className="grid grid-cols-3 gap-4 items-center">
          <WalletCard
            title={isBuyer ? 'Your Wallet (Buyer)' : 'Buyer Wallet'}
            address="0x7F3d…3b9A"
            balance={15000000}
          />
          <div className="flex justify-center text-white/20">
            <motion.div animate={fundingState === 'transferring' ? { x: [0, 16, 0] } : {}} transition={{ repeat: Infinity, duration: 0.8 }}>
              <ArrowRight className="w-7 h-7" />
            </motion.div>
          </div>
          <FrostedCard className="p-4 flex flex-col items-center justify-center border-emerald-500/25 bg-emerald-500/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/5 blur-xl" />
            <Lock className="w-5 h-5 text-emerald-400 mb-1.5 relative z-10" />
            <span className="text-[11px] font-semibold text-white/70 relative z-10">
              {bank ? bank.name : 'Bank / Escrow'}
            </span>
            <code className="text-[10px] text-emerald-400 font-mono mt-0.5 relative z-10">0x99…F4c2</code>
            <span className="text-[9px] text-white/30 relative z-10 mt-1">Smart Contract</span>
          </FrostedCard>
        </div>

        {/* Escrow details + action */}
        <FrostedCard className="p-6">
          {/* Amount */}
          <div className="text-center mb-6">
            <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Required Deposit</p>
            <p className="text-4xl font-bold text-white">
              $8,500,000{' '}
              <span className="text-base font-normal text-white/40">USDC</span>
            </p>
          </div>

          {/* Breakdown */}
          <div className="space-y-2 mb-6 border-t border-white/[0.06] pt-5">
            {[
              { label: 'Contract',          value: 'CTR-9011-C — Riverfront Development Phase 1' },
              { label: 'Property',          value: '88 River Rd, Austin, TX 78701' },
              { label: 'Developer',         value: 'Riverfront Developers' },
              { label: 'Penalty Rate',      value: '5.0% of escrow on breach' },
              { label: 'SLA Period',        value: '45 days from funding' },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-start justify-between gap-4 text-[11px]">
                <span className="text-white/30 shrink-0">{label}</span>
                <span className="text-white/65 text-right">{value}</span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {fundingState === 'idle' && (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {isBuyer ? (
                  <button
                    onClick={handleFund}
                    className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-[12px] font-semibold transition-colors shadow-[0_0_20px_rgba(139,92,246,0.3)] flex items-center justify-center gap-2"
                  >
                    <Banknote className="w-4 h-4" />
                    Confirm & Transfer Funds to Escrow
                  </button>
                ) : (
                  <div className="py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center text-[12px] text-white/30">
                    Awaiting Buyer deposit — no action required
                  </div>
                )}
              </motion.div>
            )}

            {fundingState === 'transferring' && (
              <motion.div key="transferring" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                <div className="flex justify-between text-[11px] text-white/60">
                  <span>Authorising Transaction…</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-violet-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: 'linear' }}
                  />
                </div>
              </motion.div>
            )}

            {fundingState === 'locked' && (
              <motion.div key="locked" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mb-3 border border-emerald-500/30">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">Funds Locked in Escrow</h3>
                <p className="text-[11px] text-white/40 mb-5">
                  {bank ? bank.name : 'The Bank'} is now holding the funds. Awaiting Auditor milestone sign-off before release.
                </p>
                <button
                  onClick={() => setLocation('/contract/CTR-9011-C')}
                  className="flex items-center gap-2 px-5 py-2 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-[12px] font-medium text-white transition-colors"
                >
                  Return to Contract <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </FrostedCard>
      </div>
    </Layout>
  );
}
