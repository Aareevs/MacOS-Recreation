
import React, { memo } from 'react';
import { motion, Reorder, useMotionValue } from 'framer-motion';
import { AppConfig } from '../types';

interface DockProps {
  apps: AppConfig[];
  onAppClick: (id: string) => void;
  onReorder: (newOrder: AppConfig[]) => void;
}

export const Dock: React.FC<DockProps> = ({ apps, onAppClick, onReorder }) => {
  // Identify where the "Recent" section starts (first unpinned app that isn't trash)
  // This assumes the 'apps' array passed in is already sorted: Pinned... -> Recent... -> Trash
  const firstRecentIndex = apps.findIndex(app => !app.pinned && app.id !== 'trash');

  return (
    <div className="fixed bottom-4 left-0 right-0 flex justify-center z-50 pointer-events-none">
      <div className="pointer-events-auto bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl px-2 pb-2 pt-2 flex items-end">
          <Reorder.Group 
            axis="x" 
            values={apps} 
            onReorder={onReorder}
            className="flex items-end gap-2"
          >
            {apps.map((app, index) => (
              <React.Fragment key={app.id}>
                  {/* Divider before Recent Apps */}
                  {index === firstRecentIndex && index > 0 && (
                      <div className="w-[1px] h-10 bg-white/20 mx-1 self-center" />
                  )}
                  
                  {/* Divider before Trash */}
                  {app.id === 'trash' && index > 0 && (
                       <div className="w-[1px] h-10 bg-white/20 mx-1 self-center" />
                  )}

                  <DockIcon 
                    app={app} 
                    onClick={() => onAppClick(app.id)} 
                  />
              </React.Fragment>
            ))}
          </Reorder.Group>
      </div>
    </div>
  );
};

const DockIcon: React.FC<{ app: AppConfig; onClick: () => void }> = memo(({ app, onClick }) => {
  const y = useMotionValue(0);

  return (
    <Reorder.Item 
        value={app} 
        id={app.id} 
        style={{ y }} 
        layout
        initial={false}
        dragMomentum={false}
        dragElastic={0.1}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="relative group flex flex-col items-center justify-end"
    >
        <div className="flex flex-col items-center gap-1">
            {/* Tooltip */}
            <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-[#282828] text-white text-xs px-3 py-1.5 rounded-md border border-white/10 shadow-xl whitespace-nowrap pointer-events-none z-50 font-medium">
                {app.name}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#282828] rotate-45 border-r border-b border-white/10"></div>
            </div>

            <motion.button
                whileHover={{ scale: 1.15, y: -8 }}
                whileTap={{ scale: 0.9, y: 0 }}
                onClick={onClick}
                className="w-12 h-12 md:w-14 md:h-14 rounded-[14px] flex items-center justify-center relative bg-white/5 shadow-inner transition-colors focus:outline-none"
                aria-label={`Open ${app.name}`}
            >
                <div className="w-full h-full overflow-hidden rounded-[14px]">
                    {app.icon}
                </div>
            </motion.button>

            {/* Active Dot */}
            <div className={`w-1 h-1 rounded-full bg-white/90 shadow-[0_0_4px_rgba(255,255,255,0.8)] transition-opacity duration-300 ${app.isOpen ? 'opacity-100' : 'opacity-0'}`} />
        </div>
    </Reorder.Item>
  );
});
