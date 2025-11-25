
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { AppConfig } from '../types';

interface LaunchpadProps {
  isOpen: boolean;
  onClose: () => void;
  apps: AppConfig[];
  onAppClick: (appId: string) => void;
}

export const Launchpad: React.FC<LaunchpadProps> = ({ isOpen, onClose, apps, onAppClick }) => {
  const [searchText, setSearchText] = useState('');

  const filteredApps = apps.filter(app => 
    app.name.toLowerCase().includes(searchText.toLowerCase()) && 
    app.id !== 'launchpad' // Don't show launchpad icon inside launchpad
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
          exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-start pt-20 bg-black/40"
          onClick={onClose}
        >
          {/* Search Bar */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="relative w-64 mb-16"
            onClick={(e) => e.stopPropagation()}
          >
            <Search className="absolute left-2 top-2 text-white/50 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-white/10 border border-white/20 rounded-md py-1.5 pl-9 pr-2 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all text-center placeholder:text-center focus:placeholder-transparent focus:text-left"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              autoFocus
            />
          </motion.div>

          {/* App Grid */}
          <div 
            className="grid grid-cols-7 gap-x-8 gap-y-12 max-w-6xl px-12"
            onClick={(e) => e.stopPropagation()}
          >
            {filteredApps.map((app, index) => (
              <motion.button
                key={app.id}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.05 * index, type: 'spring', stiffness: 300, damping: 20 }}
                onClick={() => {
                    onAppClick(app.id);
                    onClose();
                }}
                className="flex flex-col items-center gap-3 group focus:outline-none"
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl transition-transform duration-200 group-hover:scale-110">
                  {/* Clone the icon to avoid styling conflicts if passed directly */}
                  {React.cloneElement(app.icon as React.ReactElement<any>, { className: 'w-full h-full object-cover' })}
                </div>
                <span className="text-white font-medium text-sm tracking-wide drop-shadow-md">{app.name}</span>
              </motion.button>
            ))}
          </div>
          
          {/* Pagination Dots (Visual Only) */}
          <div className="absolute bottom-8 flex gap-2">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white/30 rounded-full"></div>
            <div className="w-2 h-2 bg-white/30 rounded-full"></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
