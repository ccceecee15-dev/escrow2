import React from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Upload, BrainCircuit, GitMerge,
  Wallet, SearchCheck, Send, History, LogOut, Building,
  Users, FileText, Banknote, Sun, Moon
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

interface LayoutProps { children: React.ReactNode }

const sellerNav = [
  { href: '/dashboard',   label: 'Dashboard',        icon: LayoutDashboard },
  { href: '/upload',      label: 'Upload Contract',   icon: Upload },
  { href: '/extraction',  label: 'AI Extraction',     icon: BrainCircuit },
  { href: '/rules',       label: 'Rule Engine',       icon: GitMerge },
  { href: '/onboard',     label: 'Onboard Parties',   icon: Users },
  { href: '/audit',       label: 'Audit Trail',       icon: History },
];

const buyerNav = [
  { href: '/dashboard',   label: 'Dashboard',         icon: LayoutDashboard },
  { href: '/funding',     label: 'Fund Escrow',       icon: Wallet },
  { href: '/audit',       label: 'Audit Trail',       icon: History },
];

const bankNav = [
  { href: '/dashboard',   label: 'Dashboard',         icon: LayoutDashboard },
  { href: '/funding',     label: 'Escrow Accounts',   icon: Banknote },
  { href: '/release',     label: 'Fund Release',      icon: Send },
  { href: '/audit',       label: 'Audit Trail',       icon: History },
];

const auditorNav = [
  { href: '/dashboard',   label: 'Dashboard',         icon: LayoutDashboard },
  { href: '/inspection',  label: 'Inspection',        icon: SearchCheck },
  { href: '/audit',       label: 'Audit Trail',       icon: History },
];

const roleLabels: Record<string, string> = {
  seller: 'Developer / Seller',
  buyer: 'Buyer',
  bank: 'Bank / Escrow',
  auditor: 'Auditor / Inspector',
};

const roleColors: Record<string, string> = {
  seller: 'text-violet-500 dark:text-violet-400',
  buyer: 'text-cyan-600 dark:text-cyan-400',
  bank: 'text-emerald-600 dark:text-emerald-400',
  auditor: 'text-amber-600 dark:text-amber-400',
};

export function Layout({ children }: LayoutProps) {
  const [location, setLocation] = useLocation();
  const { selectedRole, setIsAuthenticated, setSelectedRole, isDark, toggleTheme } = useAppContext();

  const navItems = selectedRole === 'seller' ? sellerNav
    : selectedRole === 'buyer' ? buyerNav
    : selectedRole === 'bank' ? bankNav
    : selectedRole === 'auditor' ? auditorNav
    : sellerNav;

  const handleLogout = () => {
    setIsAuthenticated(false);
    setSelectedRole(null);
    setLocation('/login');
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative transition-colors duration-300">
      {/* Ambient glow — subtle in light, vivid in dark */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 dark:bg-primary/10 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-secondary/5 dark:bg-secondary/10 blur-[120px] animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="relative z-20 w-60 h-full border-r border-black/[0.07] dark:border-white/[0.07] bg-white/90 dark:bg-[hsl(220,28%,8%)]/80 backdrop-blur-2xl flex flex-col shrink-0 transition-colors duration-300"
      >
        {/* Wordmark */}
        <div className="px-5 py-5 flex items-center gap-2.5 border-b border-black/[0.06] dark:border-white/[0.06]">
          <div className="w-7 h-7 rounded-lg bg-violet-500/15 dark:bg-violet-500/20 border border-violet-500/25 dark:border-violet-500/30 flex items-center justify-center shrink-0">
            <Building className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
          </div>
          <span className="font-semibold text-sm tracking-tight text-slate-800 dark:text-white/90">SmartEscrow</span>
        </div>

        {/* Role pill */}
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.06]">
            <span className={cn('text-[10px] font-semibold uppercase tracking-widest', roleColors[selectedRole ?? ''] ?? 'text-slate-400 dark:text-white/40')}>
              {roleLabels[selectedRole ?? ''] ?? 'Guest'}
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
          <p className="px-2 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-white/20">Navigation</p>
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== '/dashboard' && location.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[12px] font-medium transition-all group relative',
                  isActive
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-400 dark:text-white/35 hover:text-slate-700 dark:hover:text-white/70 hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                )}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-violet-500/10 dark:bg-violet-500/10 rounded-lg border border-violet-500/20 dark:border-violet-500/20"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={cn('h-4 w-4 relative z-10 shrink-0', isActive ? 'text-violet-600 dark:text-violet-400' : 'text-slate-300 dark:text-white/30 group-hover:text-slate-500 dark:group-hover:text-white/50')} />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer: user info + theme toggle + logout */}
        <div className="p-3 border-t border-black/[0.06] dark:border-white/[0.06] space-y-2">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg border border-black/[0.06] dark:border-white/[0.06] bg-black/[0.02] dark:bg-white/[0.03] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors group"
          >
            <div className="w-5 h-5 rounded-md flex items-center justify-center">
              {isDark
                ? <Sun className="h-3.5 w-3.5 text-amber-400" />
                : <Moon className="h-3.5 w-3.5 text-violet-500" />
              }
            </div>
            <span className="text-[11px] font-medium text-slate-500 dark:text-white/40 group-hover:text-slate-700 dark:group-hover:text-white/60 transition-colors">
              {isDark ? 'Light mode' : 'Dark mode'}
            </span>
            {/* Toggle pill */}
            <div className="ml-auto w-7 h-4 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.06] dark:bg-white/[0.06] relative shrink-0">
              <motion.div
                layout
                className={cn('absolute top-0.5 w-3 h-3 rounded-full', isDark ? 'bg-violet-400' : 'bg-amber-400')}
                animate={{ left: isDark ? 'calc(100% - 14px)' : '2px' }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            </div>
          </button>

          {/* User + logout */}
          <div className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.05]">
            <div>
              <p className="text-[10px] text-slate-400 dark:text-white/25">Signed in as</p>
              <p className="text-[11px] font-semibold text-slate-600 dark:text-white/70">{roleLabels[selectedRole ?? ''] ?? 'Guest'}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-md hover:bg-black/[0.07] dark:hover:bg-white/10 text-slate-300 dark:text-white/25 hover:text-red-500 dark:hover:text-red-400 transition-colors"
              title="Logout"
              data-testid="btn-logout"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main */}
      <main className="flex-1 relative z-10 overflow-hidden flex flex-col min-w-0">
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="h-full max-w-7xl mx-auto"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
