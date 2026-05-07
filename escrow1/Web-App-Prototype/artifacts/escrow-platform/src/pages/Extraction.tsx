import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { BrainCircuit, Check, Edit2, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { FrostedCard } from '@/components/FrostedCard';
import { cn } from '@/lib/utils';

const extractedData = [
  { id: 'buyer', label: 'Buyer Name', value: 'Apex Holdings LLC', confidence: 98, highlight: 'top-[15%] left-[20%] w-[40%] h-8' },
  { id: 'seller', label: 'Seller Name', value: 'Coastal Properties Inc', confidence: 99, highlight: 'top-[25%] left-[20%] w-[45%] h-8' },
  { id: 'address', label: 'Property Address', value: '1420 Ocean Blvd, Santa Monica, CA 90401', confidence: 95, highlight: 'top-[35%] left-[10%] w-[70%] h-8' },
  { id: 'amount', label: 'Escrow Amount', value: '$4,500,000', confidence: 99, highlight: 'top-[50%] left-[30%] w-[25%] h-8' },
  { id: 'date', label: 'Due Date', value: 'Nov 15, 2024', confidence: 92, highlight: 'top-[60%] left-[15%] w-[30%] h-8' },
  { id: 'sla', label: 'SLA Days', value: '30 Days', confidence: 85, highlight: 'top-[75%] left-[10%] w-[20%] h-8' },
  { id: 'penalty', label: 'Penalty %', value: '2.5%', confidence: 88, highlight: 'top-[85%] left-[40%] w-[15%] h-8' },
];

export default function Extraction() {
  const [, setLocation] = useLocation();
  const [activeField, setActiveField] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>(
    extractedData.reduce((acc, curr) => ({ ...acc, [curr.id]: curr.value }), {})
  );

  const handleApprove = () => {
    setLocation('/rules');
  };

  return (
    <Layout>
      <div className="h-full flex flex-col">
        <div className="flex justify-between items-end mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-foreground">AI Extraction Review</h1>
              <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium flex items-center gap-2 border border-primary/30">
                <BrainCircuit className="w-3 h-3" />
                94% Overall Confidence
              </span>
            </div>
            <p className="text-muted-foreground">Verify the extracted fields before generating escrow rules.</p>
          </div>
          <button 
            onClick={handleApprove}
            className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
            data-testid="btn-approve-extraction"
          >
            Approve & Generate Rules <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0 pb-6">
          {/* Left: Document Preview */}
          <FrostedCard className="p-2 relative flex flex-col h-[600px] lg:h-auto">
            <div className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/10 text-xs font-mono">
              document.pdf
            </div>
            
            <div className="flex-1 bg-white/90 rounded-lg relative overflow-hidden text-black/80 p-8 shadow-inner font-serif text-[10px] leading-relaxed">
              <div className="h-full w-full opacity-30 select-none pointer-events-none">
                <h2 className="text-lg font-bold text-center mb-6">COMMERCIAL REAL ESTATE PURCHASE AGREEMENT</h2>
                <p className="mb-4">THIS COMMERCIAL REAL ESTATE PURCHASE AGREEMENT (this "Agreement") is made and entered into as of October 1, 2024, by and between Coastal Properties Inc ("Seller") and Apex Holdings LLC ("Buyer").</p>
                <p className="mb-4">1. PROPERTY. Seller agrees to sell and Buyer agrees to buy the property located at 1420 Ocean Blvd, Santa Monica, CA 90401 (the "Property").</p>
                <p className="mb-4">2. PURCHASE PRICE. The total purchase price to be paid by Buyer to Seller for the Property is $4,500,000 (the "Purchase Price").</p>
                <p className="mb-4">3. ESCROW AND CLOSING. Escrow shall be opened within 3 days. The closing date shall be on or before Nov 15, 2024.</p>
                <p className="mb-4">4. DUE DILIGENCE. Buyer shall have 30 Days from the effective date to complete all due diligence and inspections.</p>
                <p className="mb-4">5. DEFAULT. In the event Buyer fails to complete the purchase, Seller shall retain a penalty of 2.5% of the escrow amount as liquidated damages.</p>
              </div>

              {/* Highlights overlay */}
              {extractedData.map((field) => (
                <div 
                  key={field.id}
                  className={cn(
                    "absolute transition-all duration-300 rounded",
                    field.highlight,
                    activeField === field.id 
                      ? "bg-primary/40 border-2 border-primary scale-105" 
                      : "bg-primary/20 border border-primary/30"
                  )}
                />
              ))}
            </div>
          </FrostedCard>

          {/* Right: Extracted Fields */}
          <FrostedCard className="p-6 flex flex-col h-[600px] lg:h-auto overflow-y-auto space-y-4">
            <h3 className="font-semibold text-lg border-b border-white/10 pb-4 mb-2">Extracted Data</h3>
            
            {extractedData.map((field, index) => (
              <motion.div 
                key={field.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "p-4 rounded-xl border transition-all cursor-pointer",
                  activeField === field.id 
                    ? "bg-primary/10 border-primary/50" 
                    : "bg-white/5 border-white/5 hover:border-white/20"
                )}
                onMouseEnter={() => setActiveField(field.id)}
                onMouseLeave={() => setActiveField(null)}
              >
                <div className="flex justify-between items-start mb-2">
                  <label className="text-sm font-medium text-muted-foreground">{field.label}</label>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs font-mono">
                      <span className={cn(
                        field.confidence > 90 ? "text-emerald-400" : "text-amber-400"
                      )}>
                        {field.confidence}%
                      </span>
                    </div>
                    <div className="w-12 h-1.5 bg-black/40 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full",
                          field.confidence > 90 ? "bg-emerald-400" : "bg-amber-400"
                        )} 
                        style={{ width: `${field.confidence}%` }} 
                      />
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <input
                    type="text"
                    value={values[field.id]}
                    onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium"
                  />
                  <Edit2 className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>
              </motion.div>
            ))}
          </FrostedCard>
        </div>
      </div>
    </Layout>
  );
}
