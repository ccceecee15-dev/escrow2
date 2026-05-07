import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { Layout } from '@/components/Layout';
import { MilestoneCard } from '@/components/MilestoneCard';
import { FrostedCard } from '@/components/FrostedCard';
import { Image, CheckCircle2, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

const initialMilestones = [
  { id: 'm1', title: 'Foundation & Substructure Complete', progress: 100, status: 'pending' as const },
  { id: 'm2', title: 'Structural Framing & Roofing', progress: 100, status: 'pending' as const },
  { id: 'm3', title: 'MEP Rough-In (Plumbing / Electrical / HVAC)', progress: 100, status: 'pending' as const },
];

export default function Inspection() {
  const [, setLocation] = useLocation();
  const { selectedRole, setInspectionApproved } = useAppContext();
  const [milestones, setMilestones] = useState(initialMilestones);
  const [allApproved, setAllApproved] = useState(false);
  const [notes, setNotes] = useState('');

  const isAuditor = selectedRole === 'auditor';
  const canAction = isAuditor;

  const handleApprove = (id: string) => {
    const updated = milestones.map(m => m.id === id ? { ...m, status: 'completed' as const } : m);
    setMilestones(updated);
    if (updated.every(m => m.status === 'completed')) {
      setTimeout(() => {
        setAllApproved(true);
        setInspectionApproved(true);
      }, 400);
    }
  };

  const handleReject = (id: string) => {
    setMilestones(milestones.map(m => m.id === id ? { ...m, status: 'failed' as const } : m));
  };

  const approvedCount = milestones.filter(m => m.status === 'completed').length;

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-6 pb-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Milestone Inspection</h1>
            <p className="text-[12px] text-white/40 mt-0.5">
              {isAuditor
                ? 'Review submitted evidence and approve or reject each construction milestone.'
                : 'Auditor reviews construction evidence and issues a completion report to trigger fund release.'}
            </p>
          </div>
          <AnimatePresence>
            {allApproved && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setLocation('/release')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-[12px] font-semibold shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-colors"
              >
                Proceed to Release <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Progress bar */}
        <FrostedCard className="p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-semibold text-white/50">Milestone Approval Progress</p>
            <p className="text-[11px] text-white/40">{approvedCount} / {milestones.length} approved</p>
          </div>
          <div className="h-1.5 w-full bg-black/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-emerald-500 rounded-full"
              animate={{ width: `${(approvedCount / milestones.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </FrostedCard>

        {/* Role context */}
        {!isAuditor && (
          <FrostedCard className="p-4 border-violet-500/15 bg-violet-500/5">
            <div className="flex items-start gap-3">
              <Info className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <p className="text-[11px] text-white/50 leading-relaxed">
                <span className="text-violet-300 font-semibold">View only.</span>{' '}
                Only the Auditor / Inspector can approve or reject milestones. Once all milestones are signed off, the Bank will be authorised to release funds to the Developer.
              </p>
            </div>
          </FrostedCard>
        )}

        {/* Contract reference */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-white/80">CTR-9011-C — Riverfront Development Phase 1</p>
            <p className="text-[10px] text-white/30">88 River Rd, Austin TX · Developer: Riverfront Developers · Escrow: $8,500,000</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Milestone checklist */}
          <div className="space-y-4">
            <h3 className="text-[12px] font-semibold text-white/60 uppercase tracking-wider">Milestone Checklist</h3>
            {milestones.map((m, i) => (
              <MilestoneCard
                key={m.id}
                title={m.title}
                progress={m.progress}
                status={m.status}
                canAction={canAction}
                onApprove={() => handleApprove(m.id)}
                onReject={() => handleReject(m.id)}
                delay={i * 0.08}
              />
            ))}

            {allApproved && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-[12px] font-semibold text-emerald-300">All milestones approved</p>
                  <p className="text-[10px] text-white/35">Completion report issued. Bank can now release funds to the Developer.</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Evidence panel */}
          <div className="space-y-4">
            <h3 className="text-[12px] font-semibold text-white/60 uppercase tracking-wider">Submitted Evidence</h3>
            <FrostedCard className="p-5">
              <div className="mb-4">
                <p className="text-[12px] font-semibold text-white/80">Foundation — Concrete Pour & Compaction Report</p>
                <p className="text-[10px] text-white/30 mt-0.5">Submitted by Developer · 3 days ago at 10:45 AM</p>
              </div>
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                {[
                  { label: 'Site Survey Photo' },
                  { label: 'Compaction Test' },
                  { label: 'Framing Elevation' },
                  { label: 'MEP Rough-In' },
                ].map(({ label }) => (
                  <div key={label} className="aspect-video bg-black/40 rounded-lg flex flex-col items-center justify-center border border-white/[0.05] relative overflow-hidden group cursor-pointer hover:border-white/15 transition-colors">
                    <div className="absolute inset-0 bg-stone-700/30 mix-blend-overlay" />
                    <Image className="w-5 h-5 text-white/20 relative z-10 group-hover:scale-110 transition-transform" />
                    <p className="text-[9px] text-white/20 mt-1.5 relative z-10">{label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: 'Engineer Cert.', value: 'Uploaded', ok: true },
                  { label: 'Safety Compliance', value: 'Verified', ok: true },
                  { label: 'SLA Status', value: 'Within period', ok: true },
                  { label: 'Previous Flags', value: 'None', ok: true },
                ].map(({ label, value, ok }) => (
                  <div key={label} className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.05]">
                    <span className="text-[10px] text-white/35">{label}</span>
                    <span className={cn('text-[10px] font-semibold', ok ? 'text-emerald-400' : 'text-red-400')}>{value}</span>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-[10px] text-white/30 uppercase tracking-wider mb-1.5">
                  {isAuditor ? 'Inspector Notes' : 'Inspector Notes (read only)'}
                </label>
                <textarea
                  readOnly={!isAuditor}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className={cn(
                    'w-full h-20 bg-white/[0.03] border border-white/[0.07] rounded-lg p-3 text-[11px] text-white/70 resize-none focus:outline-none transition-all',
                    isAuditor ? 'focus:border-violet-500/40 focus:ring-1 focus:ring-violet-500/20' : 'cursor-default opacity-50'
                  )}
                  placeholder={isAuditor ? 'Add inspection notes or observations…' : 'No notes added yet.'}
                />
              </div>
            </FrostedCard>
          </div>
        </div>
      </div>
    </Layout>
  );
}
