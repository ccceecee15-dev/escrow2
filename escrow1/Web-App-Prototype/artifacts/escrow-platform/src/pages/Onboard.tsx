import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { FrostedCard } from '@/components/FrostedCard';
import { useAppContext, OnboardedParty } from '@/context/AppContext';
import { Briefcase, UserCircle, ShieldCheck, CheckCircle2, ArrowRight, Send, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type PartyRole = 'bank' | 'buyer' | 'auditor';

interface PartyForm {
  role: PartyRole;
  name: string;
  email: string;
  wallet: string;
}

const partyConfig: Record<PartyRole, { label: string; sub: string; icon: typeof Briefcase; color: string; bg: string; required: boolean }> = {
  bank: {
    label: 'Bank / Escrow Officer',
    sub: 'Holds and releases escrowed funds on behalf of all parties.',
    icon: Briefcase,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    required: true,
  },
  buyer: {
    label: 'Buyer',
    sub: 'Funds the escrow and receives title upon project completion.',
    icon: UserCircle,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/20',
    required: true,
  },
  auditor: {
    label: 'Auditor / Inspector',
    sub: 'Regulator-approved third party that verifies construction milestones.',
    icon: ShieldCheck,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    required: false,
  },
};

const defaultForms: PartyForm[] = [
  { role: 'bank',    name: '', email: '', wallet: '' },
  { role: 'buyer',   name: '', email: '', wallet: '' },
];

export default function Onboard() {
  const [, setLocation] = useLocation();
  const { onboardedParties, setOnboardedParties } = useAppContext();
  const [forms, setForms] = useState<PartyForm[]>(defaultForms);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const hasAuditor = forms.some(f => f.role === 'auditor');

  const update = (index: number, field: keyof PartyForm, value: string) => {
    setForms(prev => prev.map((f, i) => i === index ? { ...f, [field]: value } : f));
  };

  const addAuditor = () => {
    if (!hasAuditor) setForms(prev => [...prev, { role: 'auditor', name: '', email: '', wallet: '' }]);
  };

  const removeAuditor = () => {
    setForms(prev => prev.filter(f => f.role !== 'auditor'));
  };

  const allValid = forms.every(f => f.name.trim() && f.email.trim());

  const handleSendInvites = () => {
    if (!allValid) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setDone(true);
      const parties: OnboardedParty[] = forms.map(f => ({
        role: f.role,
        name: f.name.trim(),
        email: f.email.trim(),
        wallet: f.wallet.trim() || `0x${Math.random().toString(16).slice(2, 10).toUpperCase()}...`,
        onboardedAt: new Date().toISOString(),
      }));
      setOnboardedParties(parties);
    }, 2000);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6 pb-10">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Onboard Parties</h1>
          <p className="text-[12px] text-white/40 mt-0.5">
            As the Developer, you invite the Bank and Buyer into this escrow contract. The Auditor is optional.
          </p>
        </div>

        {/* Already onboarded */}
        {onboardedParties.length > 0 && !done && (
          <FrostedCard className="p-4 border-emerald-500/20 bg-emerald-500/5">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <p className="text-[12px] font-semibold text-emerald-300">Parties already onboarded</p>
            </div>
            <div className="space-y-2">
              {onboardedParties.map(p => (
                <div key={p.role} className="flex items-center gap-3 text-[11px] text-white/50">
                  <span className="capitalize font-semibold text-white/70">{partyConfig[p.role].label}</span>
                  <span>—</span>
                  <span>{p.name}</span>
                  <span className="text-white/30">{p.email}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setLocation('/contract/CTR-9011-C')}
              className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              View Contract <ArrowRight className="w-3 h-3" />
            </button>
          </FrostedCard>
        )}

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">

              {/* Role explanation */}
              <div className="grid grid-cols-3 gap-3">
                {(Object.entries(partyConfig) as [PartyRole, typeof partyConfig[PartyRole]][]).map(([role, cfg]) => {
                  const Icon = cfg.icon;
                  return (
                    <div key={role} className={cn('p-3 rounded-lg border', cfg.bg)}>
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className={cn('w-3.5 h-3.5', cfg.color)} />
                        <span className={cn('text-[11px] font-semibold', cfg.color)}>{cfg.label}</span>
                        {!cfg.required && <span className="text-[9px] text-white/30 ml-auto">Optional</span>}
                      </div>
                      <p className="text-[10px] text-white/35 leading-snug">{cfg.sub}</p>
                    </div>
                  );
                })}
              </div>

              {/* Forms */}
              {forms.map((form, i) => {
                const cfg = partyConfig[form.role];
                const Icon = cfg.icon;
                return (
                  <motion.div
                    key={`${form.role}-${i}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <FrostedCard className="p-5">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2.5">
                          <div className={cn('w-7 h-7 rounded-lg border flex items-center justify-center', cfg.bg)}>
                            <Icon className={cn('w-3.5 h-3.5', cfg.color)} />
                          </div>
                          <div>
                            <p className="text-[12px] font-semibold text-white/80">{cfg.label}</p>
                            {!cfg.required && <p className="text-[10px] text-white/30">Optional</p>}
                          </div>
                        </div>
                        {form.role === 'auditor' && (
                          <button onClick={removeAuditor} className="p-1 rounded hover:bg-white/10 text-white/30 hover:text-white/60 transition-colors">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-white/30 uppercase tracking-wider mb-1.5">Full Name *</label>
                          <input
                            type="text"
                            value={form.name}
                            onChange={e => update(i, 'name', e.target.value)}
                            placeholder={form.role === 'bank' ? 'e.g. HDFC Bank Escrow Desk' : form.role === 'buyer' ? 'e.g. Apex Holdings LLC' : 'e.g. Central Building Inspector'}
                            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-[12px] text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/40 focus:ring-1 focus:ring-violet-500/20 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-white/30 uppercase tracking-wider mb-1.5">Email Address *</label>
                          <input
                            type="email"
                            value={form.email}
                            onChange={e => update(i, 'email', e.target.value)}
                            placeholder="name@organisation.com"
                            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-[12px] text-white placeholder:text-white/20 focus:outline-none focus:border-violet-500/40 focus:ring-1 focus:ring-violet-500/20 transition-all"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[10px] text-white/30 uppercase tracking-wider mb-1.5">Wallet Address <span className="text-white/20 normal-case">(optional — can be added later)</span></label>
                          <input
                            type="text"
                            value={form.wallet}
                            onChange={e => update(i, 'wallet', e.target.value)}
                            placeholder="0x..."
                            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-[12px] text-white font-mono placeholder:text-white/20 focus:outline-none focus:border-violet-500/40 focus:ring-1 focus:ring-violet-500/20 transition-all"
                          />
                        </div>
                      </div>
                    </FrostedCard>
                  </motion.div>
                );
              })}

              {/* Add auditor */}
              {!hasAuditor && (
                <button
                  onClick={addAuditor}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-dashed border-white/10 text-[12px] text-white/30 hover:text-white/60 hover:border-white/20 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Auditor / Inspector (Optional)
                </button>
              )}

              {/* Send invites */}
              <button
                onClick={handleSendInvites}
                disabled={!allValid || sending}
                className={cn(
                  'w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[12px] font-semibold transition-all',
                  allValid && !sending
                    ? 'bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)]'
                    : 'bg-white/5 text-white/20 cursor-not-allowed'
                )}
              >
                {sending ? (
                  <>
                    <div className="w-3.5 h-3.5 border border-white/30 border-t-white rounded-full animate-spin" />
                    Sending Invitations…
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Send Invitations & Onboard Parties
                  </>
                )}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <FrostedCard className="p-8 text-center border-emerald-500/25 bg-emerald-500/5">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                  className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                </motion.div>
                <h2 className="text-base font-bold text-white mb-1">Invitations Sent</h2>
                <p className="text-[12px] text-white/40 mb-6">
                  All parties have been notified and onboarded to this escrow contract. The Buyer will now proceed to fund the escrow.
                </p>

                <div className="space-y-2 text-left mb-6">
                  {forms.map(f => {
                    const cfg = partyConfig[f.role];
                    const Icon = cfg.icon;
                    return (
                      <div key={f.role} className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                        <Icon className={cn('w-4 h-4 shrink-0', cfg.color)} />
                        <div className="flex-1 min-w-0">
                          <p className="text-[12px] font-semibold text-white/80">{f.name}</p>
                          <p className="text-[10px] text-white/30">{cfg.label} · {f.email}</p>
                        </div>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => setLocation('/contract/CTR-9011-C')}
                  className="flex items-center gap-2 mx-auto px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-[12px] font-semibold transition-colors"
                >
                  View Contract <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </FrostedCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
