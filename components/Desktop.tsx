
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSETS } from '../constants';
import { AppConfig } from '../types';
import { format } from 'date-fns';
import { WeatherWidget } from './widgets/WeatherWidget';
import { CalendarWidget } from './widgets/CalendarWidget';
import { CalendarApp } from './CalendarApp';
import { NotesApp } from './apps/NotesApp';
import { SettingsApp } from './apps/SettingsApp';
import { BrowserApp } from './apps/BrowserApp';
import { GeminiApp } from './apps/GeminiApp';
import { Launchpad } from './Launchpad';
import { Dock } from './Dock';
import { Window } from './Window';
import { 
  AppWindow, 
  Calendar, 
  Terminal, 
  Mail, 
  Trash2, 
  FolderPlus,
  Info,
} from 'lucide-react';

interface DesktopProps {
  // Props can be expanded
}

export const Desktop: React.FC<DesktopProps> = () => {
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [zIndices, setZIndices] = useState<Record<string, number>>({});
  const [isLaunchpadOpen, setIsLaunchpadOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const bringToFront = (id: string) => {
    setActiveWindowId(id);
    const maxZ = Math.max(0, ...Object.values(zIndices).map(Number), 10);
    setZIndices(prev => ({ ...prev, [id]: maxZ + 1 }));
  };

  const [apps, setApps] = useState<AppConfig[]>([
    { 
        id: 'finder', 
        name: 'Finder', 
        icon: <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn52G92QmgQNB3lyZwL2Mghw6aHuLPGVmaNA&s" alt="Finder" className="w-full h-full object-cover" />, 
        isOpen: false, 
        isMinimized: false,
        pinned: true,
        width: 800,
        height: 500,
        component: <div className="p-4 text-center text-white/60">Finder content...</div>
    },
    { 
        id: 'launchpad', 
        name: 'Launchpad', 
        icon: <img src="https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/9f87c5a09e493cd8ddcc07f1e9c99736_hSnZbFTzvv.png" alt="Launchpad" className="w-full h-full object-contain p-0.5" />, 
        isOpen: false, 
        isMinimized: false,
        pinned: true
    },
    { 
        id: 'whatsapp', 
        name: 'WhatsApp', 
        icon: <img src="https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/6bebb24cf42c3ae62d896ba53093e6bb_low_res_WhatsApp.png" alt="WhatsApp" className="w-full h-full object-cover" />, 
        isOpen: false, 
        isMinimized: false,
        pinned: true,
        width: 800,
        height: 600,
        component: <div className="p-4 text-white">WhatsApp Web Integration Placeholder</div>
    },
    { 
        id: 'edge', 
        name: 'Edge', 
        icon: <img src="https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/bafbc32cecde720977620b25c8ca06ea_gaIwmlpo17.png" alt="Edge" className="w-full h-full object-cover" />,
        isOpen: false, 
        isMinimized: false,
        pinned: true,
        width: 900,
        height: 600,
        component: <BrowserApp />
    },
    { 
        id: 'gemini', 
        name: 'Gemini', 
        icon: <img src="https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/gemini-color.png" alt="Gemini" className="w-full h-full object-contain p-0.5" />, 
        isOpen: false, 
        isMinimized: false,
        pinned: false,
        width: 800,
        height: 600,
        component: <GeminiApp />
    },
    { 
        id: 'mail', 
        name: 'Mail', 
        icon: <div className="w-full h-full bg-blue-500 flex items-center justify-center"><Mail className="text-white" size={32} /></div>, 
        isOpen: false, 
        isMinimized: false,
        pinned: true
    },
    { 
        id: 'notion', 
        name: 'Notion', 
        icon: <img src="https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png" alt="Notion" className="w-full h-full object-cover" />, 
        isOpen: false, 
        isMinimized: false,
        pinned: true,
        width: 800,
        height: 600,
        component: <NotesApp /> 
    },
    { 
        id: 'vy', 
        name: 'Vy', 
        icon: <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeK4kqGAWSK97f7biWBexx2YvOgPXPaQrL4Q&s" alt="Vy" className="w-full h-full object-cover" />, 
        isOpen: false, 
        isMinimized: false,
        pinned: true,
        component: <div className="p-4 text-white">Vy Application</div>
    },
    { 
        id: 'calendar', 
        name: 'Calendar', 
        icon: <div className="w-full h-full bg-white flex items-center justify-center"><Calendar className="text-red-600" size={36} /></div>, 
        isOpen: false, 
        isMinimized: false,
        pinned: false, 
        width: 700,
        height: 500,
        component: <CalendarApp />
    },
    { 
        id: 'weather', 
        name: 'Weather', 
        icon: <div className="bg-blue-400 w-full h-full flex items-center justify-center"><AppWindow size={28} className="text-white"/></div>, 
        isOpen: false, 
        isMinimized: false,
        pinned: false,
        width: 800,
        height: 500,
        component: <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-800"><WeatherWidget /></div>
    },
    {
        id: 'antigravity',
        name: 'Antigravity',
        icon: (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <img 
              src="https://nerdschalk.com/content/images/2025/11/google-antigravity-logo.png" 
              alt="Antigravity" 
              className="w-full h-full object-cover" 
            />
          </div>
        ),
        isOpen: false,
        isMinimized: false,
        pinned: true,
        component: <div className="font-mono text-sm text-green-400 p-4">console.log("Antigravity initiated...");</div>
    },
    { 
        id: 'terminal', 
        name: 'Terminal', 
        icon: <div className="w-full h-full bg-black flex items-center justify-center border border-gray-700"><Terminal className="text-white" size={32} /></div>, 
        isOpen: false, 
        isMinimized: false,
        pinned: true,
        component: <div className="font-mono text-xs text-white p-2">{'>'}_ ssh root@mac-web<br/>Authenticated.</div>
    },
    { 
        id: 'appstore', 
        name: 'App Store', 
        icon: <img src="https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/44ae64dd703346990723c23b5d1624c8_low_res_App_Store__Tahoe_Dark_.png" alt="App Store" className="w-full h-full object-contain" />, 
        isOpen: false, 
        isMinimized: false,
        pinned: true 
    },
    { 
        id: 'settings', 
        name: 'System Settings', 
        icon: <img src="https://parsefiles.back4app.com/JPaQcFfEEQ1ePBxbf6wvzkPMEqKYHhPYv8boI1Rc/ee1d55d2024ec98f4e4859017e95cf36_uB4FckQwO2.png" alt="System Settings" className="w-full h-full object-contain" />, 
        isOpen: false, 
        isMinimized: false,
        pinned: true,
        width: 800,
        height: 550,
        component: <SettingsApp />
    },
    { 
        id: 'trash', 
        name: 'Bin', 
        icon: <div className="w-full h-full bg-white/20 flex items-center justify-center backdrop-blur-sm"><Trash2 className="text-gray-200" size={28} /></div>, 
        isOpen: false, 
        isMinimized: false,
        pinned: true 
    }
  ]);

  const toggleApp = (id: string) => {
    if (id === 'launchpad') {
        setIsLaunchpadOpen(!isLaunchpadOpen);
        return;
    }

    setApps(apps.map(app => {
      if (app.id === id) {
        if (!app.isOpen) bringToFront(id);
        return { ...app, isOpen: true, isMinimized: false };
      }
      return app;
    }));
  };

  const closeApp = (id: string) => {
    setApps(apps.map(app => app.id === id ? { ...app, isOpen: false } : app));
  };

  const handleDockReorder = (newOrder: AppConfig[]) => {
      const newOrderIds = newOrder.map(a => a.id);
      const remainingApps = apps.filter(a => !newOrderIds.includes(a.id));
      setApps([...newOrder, ...remainingApps]);
  };

  const handleWidgetDragStart = () => {
    isDraggingRef.current = true;
  };

  const handleWidgetClick = (appId: string) => {
    if (!isDraggingRef.current) {
        toggleApp(appId);
    }
    setTimeout(() => { isDraggingRef.current = false; }, 100);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const x = Math.min(e.clientX, window.innerWidth - 250);
    const y = Math.min(e.clientY, window.innerHeight - 350);
    setContextMenu({ x, y });
  };

  const pinnedApps = apps.filter(app => app.pinned && app.id !== 'trash');
  const recentApps = apps.filter(app => !app.pinned && app.isOpen && app.id !== 'trash');
  const trashApp = apps.find(app => app.id === 'trash');
  
  const dockApps = [
      ...pinnedApps, 
      ...recentApps, 
      ...(trashApp ? [trashApp] : [])
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute inset-0 overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${ASSETS.WALLPAPER})` }}
      onContextMenu={handleContextMenu}
    >
      {/* Menu Bar */}
      <div className="h-8 bg-black/30 backdrop-blur-xl flex items-center justify-between px-4 text-sm font-medium text-white shadow-sm z-40 relative border-b border-white/5">
        <div className="flex items-center gap-4">
          <span className="font-bold text-lg drop-shadow-md"></span>
          <span className="font-semibold hidden sm:inline drop-shadow-md">Finder</span>
          <span className="hidden sm:inline opacity-90">File</span>
          <span className="hidden sm:inline opacity-90">Edit</span>
          <span className="hidden sm:inline opacity-90">View</span>
          <span className="hidden sm:inline opacity-90">Go</span>
          <span className="hidden sm:inline opacity-90">Window</span>
          <span className="hidden sm:inline opacity-90">Help</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="opacity-90">100%</span>
          <span className="drop-shadow-md">{format(new Date(), 'EEE MMM d h:mm aa')}</span>
        </div>
      </div>

      {/* Movable Desktop Widgets */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="w-full h-full relative pointer-events-auto">
            {/* Weather Widget */}
            <motion.div 
                drag 
                dragMomentum={false}
                onDragStart={handleWidgetDragStart}
                className="absolute top-12 left-8 w-80 h-80 bg-black/50 backdrop-blur-2xl border border-white/10 rounded-[22px] shadow-2xl overflow-hidden cursor-move transition-all hover:bg-black/60 hover:border-white/20"
                onContextMenu={(e) => e.stopPropagation()} 
            >
                <WeatherWidget />
            </motion.div>

            {/* Calendar Widget */}
            <motion.div 
                drag 
                dragMomentum={false}
                onDragStart={handleWidgetDragStart}
                onPointerUp={() => handleWidgetClick('calendar')}
                className="absolute top-12 left-[24rem] w-80 h-80 bg-black/50 backdrop-blur-2xl border border-white/10 rounded-[22px] shadow-2xl overflow-hidden cursor-move group transition-all hover:bg-black/60 hover:border-white/20"
                onContextMenu={(e) => e.stopPropagation()}
            >
                <div className="w-full h-full cursor-pointer">
                    <CalendarWidget />
                </div>
            </motion.div>
        </div>
      </div>

      {/* Desktop Context Menu */}
      <AnimatePresence>
        {contextMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="absolute z-[60] min-w-[240px] bg-[#2C2C2C]/80 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl py-1.5 text-[13px] text-[#E6E6E6] font-medium select-none ring-1 ring-black/50"
            style={{ top: contextMenu.y, left: contextMenu.x }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-1">
              <div className="group flex items-center justify-between px-3 py-1.5 mx-1 rounded-[5px] hover:bg-[#007AFF] hover:text-white transition-colors cursor-default">
                <span className="flex items-center gap-3">
                    <FolderPlus size={15} className="text-white/70 group-hover:text-white stroke-[1.5]"/> New Folder
                </span>
              </div>
              
              <div className="h-[1px] bg-white/10 my-1.5 mx-3" />

              <div className="group flex items-center justify-between px-3 py-1.5 mx-1 rounded-[5px] hover:bg-[#007AFF] hover:text-white transition-colors cursor-default">
                <span className="flex items-center gap-3">
                    <Info size={15} className="text-white/70 group-hover:text-white stroke-[1.5]"/> Get Info
                </span>
              </div>
              <div className="group flex items-center justify-between px-3 py-1.5 mx-1 rounded-[5px] hover:bg-[#007AFF] hover:text-white transition-colors cursor-default">
                <span className="pl-[27px]">Change Wallpaper...</span>
              </div>
              <div className="group flex items-center justify-between px-3 py-1.5 mx-1 rounded-[5px] hover:bg-[#007AFF] hover:text-white transition-colors cursor-default">
                <span className="pl-[27px]">Edit Widgets...</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Windows Area */}
      <AnimatePresence>
        {apps.filter(app => app.isOpen && app.component).map(app => (
          <Window
            key={app.id}
            id={app.id}
            title={app.name}
            onClose={closeApp}
            zIndex={zIndices[app.id] || 10}
            onFocus={bringToFront}
            width={app.width}
            height={app.height}
          >
            {app.component}
          </Window>
        ))}
      </AnimatePresence>

      <Launchpad 
        isOpen={isLaunchpadOpen} 
        onClose={() => setIsLaunchpadOpen(false)} 
        apps={apps} 
        onAppClick={toggleApp}
      />

      <Dock 
        apps={dockApps} 
        onAppClick={toggleApp} 
        onReorder={handleDockReorder}
      />
    </motion.div>
  );
};
