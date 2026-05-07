import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { CheckCircle2, Download, ExternalLink, ArrowLeft } from 'lucide-react';
import { WalletCard } from '@/components/WalletCard';
import { FrostedCard } from '@/components/FrostedCard';
import { BlockchainRecord } from '@/components/BlockchainRecord';

export default function Release() {
  const [, setLocation] = useLocation();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Sequence the release animation
    const timer1 = setTimeout(() => setStage(1), 1000); // Trigger particle explosion
    const timer2 = setTimeout(() => setStage(2), 2500); // Show receipt
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, []);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative overflow-hidden">
      
      {/* Background particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {stage >= 1 && Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-primary"
            initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
            animate={{ 
              x: (Math.random() - 0.5) * window.innerWidth * 1.5, 
              y: (Math.random() - 0.5) * window.innerHeight * 1.5,
              opacity: 0,
              scale: Math.random() * 2 + 1
            }}
            transition={{ duration: 1.5 + Math.random(), ease: "easeOut" }}
            style={{ 
              backgroundColor: Math.random() > 0.5 ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
              boxShadow: '0 0 10px currentColor'
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6">
        <motion.div 
          className="w-full max-w-2xl"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {stage < 2 ? (
            <div className="text-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 mx-auto border-4 border-primary/20 border-t-primary rounded-full mb-8"
              />
              <h2 className="text-3xl font-bold text-foreground">Executing Smart Contract...</h2>
              <p className="text-muted-foreground mt-4 text-lg">Releasing $4,500,000 to Seller</p>
            </div>
          ) : (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <FrostedCard className="p-8 md:p-10 border-primary/30">
                <div className="flex flex-col items-center text-center mb-10">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(196,181,253,0.4)] border border-primary/40">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Escrow Released</h1>
                  <p className="text-muted-foreground">The smart contract has successfully executed the transfer.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Amount Transferred</p>
                    <p className="text-3xl font-bold text-foreground">$4,500,000 <span className="text-sm font-normal text-muted-foreground">USDC</span></p>
                  </div>
                  <div className="space-y-1 md:text-right">
                    <p className="text-sm text-muted-foreground">Date & Time</p>
                    <p className="text-lg font-medium text-foreground">{new Date().toLocaleString()}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <WalletCard 
                    title="Recipient (Seller)" 
                    address="0x8B...9d2E" 
                    className="bg-black/20"
                  />
                  
                  <div>
                    <p className="text-sm font-medium mb-3">Transaction Receipt</p>
                    <BlockchainRecord 
                      hash="0x5f8b92a3c7412d449e3a4c772d1f8b55" 
                      blockNumber={18465000} 
                      timestamp={new Date().toISOString()} 
                      type="Release Execution"
                      className="bg-black/20"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-10">
                  <button className="flex-1 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-medium flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Download PDF
                  </button>
                  <button 
                    onClick={() => setLocation('/dashboard')}
                    className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(196,181,253,0.2)]"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                  </button>
                </div>
              </FrostedCard>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
