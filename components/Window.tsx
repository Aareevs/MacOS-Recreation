
import React, { useRef } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Minus, Maximize2 } from 'lucide-react';

interface WindowProps {
  id: string;
  title: string;
  onClose: (id: string) => void;
  children: React.ReactNode;
  zIndex: number;
  onFocus: (id: string) => void;
  width?: number;
  height?: number;
}

export const Window: React.FC<WindowProps> = ({ id, title, onClose, children, zIndex, onFocus, width = 800, height = 550 }) => {
  const dragControls = useDragControls();
  
  // Ensure the window fits within the viewport with a safe margin for the dock and menu bar
  // Default to a slightly smaller size if the requested size is too big for the screen
  const safeWidth = Math.min(width, window.innerWidth * 0.9);
  const safeHeight = Math.min(height, window.innerHeight * 0.8);

  // Calculate center position but bias towards the top to ensure title bar is visible
  // Menu bar is approx 32px, so we ensure y is at least 50
  const initialX = Math.max(0, (window.innerWidth - safeWidth) / 2) + (Math.random() * 20 - 10);
  const initialY = Math.max(50, (window.innerHeight - safeHeight) / 2 - 50) + (Math.random() * 20 - 10);

  return (
    <>
      <motion.div
        drag
        dragListener={false} // Disable default drag listener (so we can attach it to title bar only)
        dragControls={dragControls}
        dragMomentum={false}
        dragElastic={0}
        initial={{ 
          scale: 0.95, 
          opacity: 0, 
          x: initialX,
          y: initialY
        }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        style={{ 
          zIndex, 
          width: safeWidth, 
          height: safeHeight,
          position: 'absolute', // Ensure framer-motion respects absolute positioning for x/y
        }}
        onMouseDown={() => onFocus(id)}
        className="bg-[#1e1e1e]/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden resize-both min-w-[300px] min-h-[200px]"
      >
        {/* Title Bar - acts as drag handle */}
        <div 
          className="h-10 bg-white/5 flex items-center px-4 justify-between select-none cursor-default border-b border-white/5 flex-shrink-0"
          onPointerDown={(e) => {
            onFocus(id);
            dragControls.start(e);
          }}
        >
          <div className="flex gap-2 group z-20" onPointerDown={(e) => e.stopPropagation()}>
            <button 
              onClick={(e) => { e.stopPropagation(); onClose(id); }}
              className="w-3 h-3 rounded-full bg-[#FF5F57] flex items-center justify-center border border-[#E0443E] hover:brightness-90 transition-all shadow-sm"
            >
               <X size={8} className="text-black/50 opacity-0 group-hover:opacity-100 font-bold" />
            </button>
            <button className="w-3 h-3 rounded-full bg-[#FEBC2E] flex items-center justify-center border border-[#D89E24] hover:brightness-90 transition-all shadow-sm">
               <Minus size={8} className="text-black/50 opacity-0 group-hover:opacity-100 font-bold" />
            </button>
            <button className="w-3 h-3 rounded-full bg-[#28C840] flex items-center justify-center border border-[#1AAB29] hover:brightness-90 transition-all shadow-sm">
               <Maximize2 size={6} className="text-black/50 opacity-0 group-hover:opacity-100 font-bold" />
            </button>
          </div>
          <div className="text-[13px] font-semibold text-white/60 absolute left-0 right-0 text-center pointer-events-none">{title}</div>
          <div className="w-14" /> {/* Spacer */}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden relative cursor-auto bg-[#1e1e1e]" onPointerDown={(e) => e.stopPropagation()}>
          {children}
        </div>
      </motion.div>
    </>
  );
};
