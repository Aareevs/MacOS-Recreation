
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ASSETS, USER_NAME } from '../constants';
import { Lock, ArrowRightCircle } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Keyboard listener for Enter/Space
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        onLogin();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onLogin]);

  return (
    <div className="fixed inset-0 z-40 overflow-hidden bg-black">
      {/* Live Wallpaper Animation (Ken Burns Effect) */}
      <motion.div 
         initial={{ scale: 1.1 }}
         animate={{ scale: 1.0 }}
         transition={{ 
           duration: 20, 
           repeat: Infinity, 
           repeatType: "mirror", 
           ease: "easeInOut" 
         }}
         className="absolute inset-0 bg-cover bg-center transform-gpu"
         style={{ backgroundImage: `url(${ASSETS.WALLPAPER})` }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full h-full flex flex-col items-center justify-start pt-[15vh]"
      >
        {/* Backdrop blur overlay for login screen feel - subtle */}
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Clock */}
          <div className="flex flex-col items-center mb-12">
            <h1 className="text-8xl font-semibold text-white/90 drop-shadow-xl tracking-tight">
              {format(time, 'HH:mm')}
            </h1>
            <h2 className="text-2xl font-medium text-white/80 mt-2 drop-shadow-lg">
              {format(time, 'EEEE, d MMMM')}
            </h2>
          </div>

          {/* User Profile */}
          <div className="flex flex-col items-center gap-6 mt-8 group">
            <button
              onClick={onLogin}
              className="relative focus:outline-none focus:ring-4 focus:ring-white/20 rounded-full transition-transform active:scale-95 hover:scale-105"
              aria-label="Log in"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl relative">
                <img 
                  src={ASSETS.LOGIN_AVATAR} 
                  alt="User Avatar" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Enter hint */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-white/60 whitespace-nowrap">
                Click to Enter
              </div>
            </button>

            <div className="text-center">
              <h3 className="text-xl font-semibold text-white drop-shadow-md">{USER_NAME}</h3>
              <p className="text-sm text-white/70 mt-1 flex items-center justify-center gap-1">
                 <Lock className="w-3 h-3" /> Touch ID or Enter Password
              </p>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-12 flex flex-col items-center text-white/50 text-sm gap-2 z-10">
          <div className="flex gap-4">
               <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md shadow-lg border border-white/5">
                       <span className="text-xs">Wi-Fi</span>
                  </div>
               </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md shadow-lg border border-white/5">
                       <span className="text-xs">User</span>
                  </div>
               </div>
          </div>
          <p className="mt-4 opacity-70">Press Enter to Log In</p>
        </div>
      </motion.div>
    </div>
  );
};
