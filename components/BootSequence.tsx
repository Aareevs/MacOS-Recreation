import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSETS } from '../constants';
import { SystemPhase } from '../types';

interface BootSequenceProps {
  phase: SystemPhase;
  onComplete: () => void;
}

export const BootSequence: React.FC<BootSequenceProps> = ({ phase, onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase === 'boot-progress') {
      const duration = 2000; // 2 seconds
      const interval = 20;
      const steps = duration / interval;
      const increment = 100 / steps;

      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setTimeout(onComplete, 200); // Short delay before login
            return 100;
          }
          return prev + increment;
        });
      }, interval);

      return () => clearInterval(timer);
    }
  }, [phase, onComplete]);

  return (
    <AnimatePresence>
      {/* Boot Splash (Just Logo) */}
      {phase === 'boot-splash' && (
        <motion.div
          key="splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
          <img src={ASSETS.APPLE_LOGO} alt="Apple Logo" className="w-24 h-24 object-contain brightness-200" />
        </motion.div>
      )}

      {/* Boot Progress */}
      {phase === 'boot-progress' && (
        <motion.div
          key="progress"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
        >
           <img src={ASSETS.APPLE_LOGO} alt="Apple Logo" className="w-24 h-24 mb-16 object-contain brightness-200" />
          
          <div className="w-64 h-1.5 bg-gray-800 rounded-full overflow-hidden relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-mac-text shadow-[0_0_10px_rgba(230,230,230,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};