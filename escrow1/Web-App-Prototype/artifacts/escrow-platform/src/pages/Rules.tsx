import React from 'react';
import { useLocation } from 'wouter';
import { Play } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { RuleNode } from '@/components/RuleNode';
import { useAppContext } from '@/context/AppContext';

export default function Rules() {
  const [, setLocation] = useLocation();
  const { setSelectedContractId, setContractDeployed } = useAppContext();

  const handleActivate = () => {
    setContractDeployed(true);
    setSelectedContractId('CTR-9011-C');
    setLocation('/onboard');
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Escrow Rule Engine</h1>
            <p className="text-[12px] text-white/40 mt-0.5">
              Smart contract logic generated from AI extraction. Deploy to blockchain, then onboard the Bank and Buyer.
            </p>
          </div>
          <button
            onClick={handleActivate}
            className="px-5 py-2.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[12px] font-semibold hover:bg-emerald-500/30 transition-colors flex items-center gap-2"
            data-testid="btn-deploy-contract"
          >
            Deploy to Blockchain <Play className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>

        <div className="relative min-h-[600px] w-full p-8 rounded-2xl bg-black/20 border border-white/5 overflow-hidden">
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
              <linearGradient id="line-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
                <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="line-grad-2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.5" />
                <stop offset="100%" stopColor="hsl(160 70% 60%)" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="line-grad-3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.5" />
                <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            <path d="M 300 100 C 450 100, 450 250, 600 250" fill="none" stroke="url(#line-grad-1)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" />
            <path d="M 600 350 C 600 450, 450 500, 300 500" fill="none" stroke="url(#line-grad-2)" strokeWidth="2" />
            <path d="M 600 350 C 600 450, 750 500, 900 500" fill="none" stroke="url(#line-grad-3)" strokeWidth="2" />
          </svg>

          <div className="relative z-10 w-full h-full flex flex-col items-center justify-between">
            <div className="w-full flex justify-start pl-[10%]">
              <RuleNode
                title="Funding Trigger"
                condition="buyer_wallet.balance >= escrow_amount"
                action="activate_escrow()"
                type="condition"
                status="inactive"
                delay={0.1}
                className="w-80"
              />
            </div>
            <div className="w-full flex justify-center">
              <RuleNode
                title="Auditor Milestone Sign-off"
                condition="all_milestones == approved && SLA_exceeded == false"
                action="allow_release()"
                type="inspection"
                status="active"
                delay={0.3}
                className="w-80"
              />
            </div>
            <div className="w-full flex justify-between px-[10%]">
              <RuleNode
                title="Bank Fund Release"
                condition="allow_release == true"
                action="transfer(developer_wallet, escrow_amount)"
                type="milestone"
                status="inactive"
                delay={0.5}
                className="w-80"
              />
              <RuleNode
                title="Breach Penalty"
                condition="due_date < current_date || inspection == rejected"
                action="trigger_penalty(2.5%)"
                type="breach"
                status="inactive"
                delay={0.6}
                className="w-80"
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
