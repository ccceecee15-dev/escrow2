import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle2, ChevronRight } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { FrostedCard } from '@/components/FrostedCard';
import { cn } from '@/lib/utils';

export default function Upload() {
  const [, setLocation] = useLocation();
  const [dragActive, setDragActive] = useState(false);
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'processing' | 'done'>('idle');
  const [progress, setProgress] = useState(0);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      startUpload();
    }
  };

  const startUpload = () => {
    setUploadState('uploading');
    
    // Simulate upload
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setUploadState('processing');
        
        // Simulate AI processing
        setTimeout(() => {
          setUploadState('done');
        }, 2000);
      }
    }, 100);
  };

  const handleReviewClick = () => {
    setLocation('/extraction');
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Upload Contract</h1>
          <p className="text-muted-foreground mt-1">Upload a real estate agreement for AI extraction.</p>
        </div>

        <FrostedCard className="p-8">
          <AnimatePresence mode="wait">
            {uploadState === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={cn(
                  "border-2 border-dashed rounded-xl p-16 flex flex-col items-center justify-center transition-colors cursor-pointer",
                  dragActive ? "border-primary bg-primary/5" : "border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10"
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={startUpload}
                data-testid="dropzone"
              >
                <div className="p-4 bg-primary/20 rounded-full mb-4 text-primary">
                  <UploadCloud className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Drag & Drop Document</h3>
                <p className="text-sm text-muted-foreground mb-6 text-center max-w-sm">
                  Upload PDF, DOCX, or scanned images. Our AI will automatically extract key escrow parameters.
                </p>
                <button className="px-6 py-2.5 rounded-lg bg-white/10 text-foreground font-medium hover:bg-white/20 transition-colors">
                  Browse Files
                </button>
              </motion.div>
            )}

            {(uploadState === 'uploading' || uploadState === 'processing') && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-16 flex flex-col items-center justify-center"
              >
                {uploadState === 'uploading' ? (
                  <>
                    <div className="w-full max-w-md mb-8">
                      <div className="flex justify-between text-sm mb-2 font-medium">
                        <span>Uploading document.pdf</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ ease: "linear" }}
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative mb-8">
                      <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-medium mb-2">Extracting Fields with AI...</h3>
                    <p className="text-muted-foreground">Parsing buyer, seller, amounts, and dates.</p>
                  </>
                )}
              </motion.div>
            )}

            {uploadState === 'done' && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center"
              >
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6 text-emerald-400">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Processing Complete</h3>
                <p className="text-muted-foreground mb-8 text-center max-w-md">
                  We've successfully extracted the key terms from your contract. Please review the AI extraction.
                </p>
                <button 
                  onClick={handleReviewClick}
                  className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                  data-testid="btn-review-extraction"
                >
                  Review Extraction <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </FrostedCard>

        {uploadState === 'idle' && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Recent Uploads</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <FrostedCard key={i} className="p-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors">
                  <div className="p-3 bg-white/5 rounded-lg text-muted-foreground">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Commercial_Lease_Draft_v{i}.pdf</h4>
                    <span className="text-xs text-muted-foreground">Uploaded 2 days ago</span>
                  </div>
                </FrostedCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
