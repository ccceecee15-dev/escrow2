import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, UserCircle, Briefcase, ShieldCheck,
  Wallet, CheckCircle2, ArrowRight, Shield, Zap, Lock, FileCheck
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

const roles = [
  { id: 'seller',  label: 'Developer / Seller', sub: 'List and manage property assets', icon: Building2 },
  { id: 'buyer',   label: 'Buyer',               sub: 'Fund and monitor escrow contracts', icon: UserCircle },
  { id: 'bank',    label: 'Bank',                 sub: 'Oversee transactions & disbursements', icon: Briefcase },
  { id: 'auditor', label: 'Auditor / Inspector',  sub: 'Verify milestones and compliance', icon: ShieldCheck },
] as const;

const features = [
  { icon: Zap,       title: 'Automated Workflows',  desc: 'Smart contracts execute release conditions without manual intervention.' },
  { icon: Shield,    title: 'Multi-Party Trust',     desc: 'All stakeholders operate within cryptographically secured roles.' },
  { icon: Lock,      title: 'Immutable Audit Trail', desc: 'Every action is timestamped and recorded on-chain for full accountability.' },
  { icon: FileCheck, title: 'Document Extraction',   desc: 'AI pulls structured data directly from uploaded contracts and deeds.' },
];

const stats = [
  { value: '$2.4B', label: 'Funds Secured' },
  { value: '18,400', label: 'Contracts Closed' },
  { value: '99.97%', label: 'Uptime SLA' },
];

export default function Login() {
  const [, setLocation] = useLocation();
  const { selectedRole, setSelectedRole, setIsAuthenticated } = useAppContext();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = () => {
    if (!selectedRole) return;
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      setIsAuthenticated(true);
      setTimeout(() => setLocation('/dashboard'), 1400);
    }, 1800);
  };

  return (
    <div className="min-h-screen w-full flex overflow-hidden bg-[hsl(220,30%,6%)]">

      {/* ── LEFT PANEL (75%) ─────────────────────────────────────────── */}
      <div className="relative hidden lg:flex lg:w-3/4 flex-col justify-between p-12 overflow-hidden">

        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-violet-600/15 blur-[140px]" />
          <div className="absolute bottom-[-15%] right-[5%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-indigo-500/8 blur-[160px]" />
        </div>

        {/* Subtle grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Top: wordmark */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
            <Building2 className="w-3.5 h-3.5 text-violet-400" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-white/80">SmartEscrow</span>
          <span className="ml-2 text-[10px] font-medium uppercase tracking-widest text-violet-400/60 border border-violet-500/20 rounded px-1.5 py-0.5">Beta</span>
        </div>

        {/* Center: hero copy */}
        <div className="relative z-10 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400/70 mb-4">
            Escrow Infrastructure
          </p>
          <h1 className="text-[2.75rem] font-bold leading-[1.1] tracking-tight text-white mb-5">
            Intelligent escrow,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              fully automated.
            </span>
          </h1>
          <p className="text-sm text-white/45 leading-relaxed max-w-md">
            SmartEscrow replaces manual escrow coordination with programmable, role-based workflows — from contract upload through automated fund release.
          </p>

          {/* Stats row */}
          <div className="mt-8 flex items-center gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-xl font-bold text-white tracking-tight">{s.value}</p>
                <p className="text-[11px] text-white/35 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Feature grid */}
          <div className="mt-10 grid grid-cols-2 gap-3">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-colors"
              >
                <div className="mt-0.5 w-6 h-6 shrink-0 rounded-md bg-violet-500/15 border border-violet-500/20 flex items-center justify-center">
                  <Icon className="w-3 h-3 text-violet-400" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-white/80 leading-tight">{title}</p>
                  <p className="mt-0.5 text-[11px] text-white/35 leading-snug">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: trust indicators */}
        <div className="relative z-10 flex items-center gap-6">
          {['SOC 2 Type II', 'ISO 27001', 'GDPR Compliant', 'ESIGN Act'].map((badge) => (
            <div key={badge} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-emerald-500/70" />
              <span className="text-[11px] text-white/30 font-medium">{badge}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT PANEL (25%) ────────────────────────────────────────── */}
      <div className="w-full lg:w-1/4 flex flex-col justify-center px-8 py-12 bg-[hsl(220,28%,8%)] border-l border-white/[0.06] relative">

        <AnimatePresence mode="wait">
          {!isConnected ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Mobile wordmark */}
              <div className="lg:hidden flex items-center gap-2 mb-8">
                <div className="w-6 h-6 rounded-md bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
                  <Building2 className="w-3 h-3 text-violet-400" />
                </div>
                <span className="text-sm font-semibold text-white/80">SmartEscrow</span>
              </div>

              <h2 className="text-base font-semibold text-white tracking-tight">Sign in</h2>
              <p className="mt-1 text-[11px] text-white/35 leading-relaxed">
                Select your access role to connect your wallet and enter the platform.
              </p>

              {/* Role selector */}
              <div className="mt-6 space-y-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-2">Access role</p>
                {roles.map((role) => {
                  const isSelected = selectedRole === role.id;
                  const Icon = role.icon;
                  return (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      data-testid={`role-${role.id}`}
                      className={cn(
                        'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all duration-150 text-left group',
                        isSelected
                          ? 'bg-violet-500/10 border-violet-500/30 text-white'
                          : 'bg-white/[0.02] border-white/[0.05] text-white/40 hover:bg-white/[0.05] hover:text-white/70 hover:border-white/10'
                      )}
                    >
                      <div className={cn(
                        'w-6 h-6 shrink-0 rounded-md flex items-center justify-center transition-colors',
                        isSelected ? 'bg-violet-500/20 border border-violet-500/30' : 'bg-white/5 border border-white/8'
                      )}>
                        <Icon className={cn('w-3 h-3', isSelected ? 'text-violet-400' : 'text-white/30')} />
                      </div>
                      <div className="min-w-0">
                        <p className={cn('text-[12px] font-medium leading-tight truncate', isSelected ? 'text-white' : 'text-white/50')}>{role.label}</p>
                        <p className={cn('text-[10px] leading-tight mt-0.5 truncate', isSelected ? 'text-white/40' : 'text-white/20')}>{role.sub}</p>
                      </div>
                      {isSelected && (
                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Connect button */}
              <button
                onClick={handleConnect}
                disabled={!selectedRole || isConnecting}
                data-testid="btn-connect"
                className={cn(
                  'mt-5 w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-[12px] font-semibold transition-all duration-150',
                  selectedRole && !isConnecting
                    ? 'bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)]'
                    : 'bg-white/5 text-white/20 cursor-not-allowed'
                )}
              >
                {isConnecting ? (
                  <>
                    <div className="w-3.5 h-3.5 border border-white/30 border-t-white rounded-full animate-spin" />
                    Connecting…
                  </>
                ) : (
                  <>
                    <Wallet className="w-3.5 h-3.5" />
                    Connect Wallet
                    {selectedRole && <ArrowRight className="w-3 h-3 ml-auto" />}
                  </>
                )}
              </button>

              {/* Footnote */}
              <p className="mt-4 text-[10px] text-white/20 leading-relaxed text-center">
                By connecting you agree to the{' '}
                <span className="underline underline-offset-2 cursor-pointer hover:text-white/40 transition-colors">Terms of Service</span>
                {' '}and{' '}
                <span className="underline underline-offset-2 cursor-pointer hover:text-white/40 transition-colors">Privacy Policy</span>.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                className="mx-auto w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center mb-4"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </motion.div>
              <h2 className="text-sm font-semibold text-white mb-1">Wallet Connected</h2>
              <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/8 rounded-md px-2.5 py-1.5 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <code className="text-[11px] text-emerald-400/80 font-mono">0x7F3d…3b9A</code>
              </div>
              <p className="text-[11px] text-white/30">Initializing secure session…</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
