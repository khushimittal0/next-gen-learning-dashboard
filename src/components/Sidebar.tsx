'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  Award, 
  TrendingUp, 
  Settings,
  ChevronLeft,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'achievements', label: 'Achievements', icon: Award },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Mobile Bottom Navigation Bar (Visible only under 768px) */}
      <nav 
        id="mobile-nav"
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-neutral-950/80 backdrop-blur-lg border-t border-neutral-900 px-4 py-2 flex justify-around items-center"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex flex-col items-center justify-center py-1 px-3 text-xs font-medium transition-colors focus:outline-none flex-1"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              {isActive && (
                <motion.div
                  layoutId="activePillMobile"
                  className="absolute inset-x-1 inset-y-0.5 bg-accent-purple/10 rounded-xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={`h-5 w-5 mb-0.5 z-10 transition-colors duration-200 ${isActive ? 'text-accent-purple' : 'text-neutral-400'}`} />
              <span className={`text-[9px] z-10 transition-colors duration-200 font-sans ${isActive ? 'text-neutral-200' : 'text-neutral-500'}`}>
                {item.label.split(' ').pop()}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Desktop & Tablet Sidebar (Visible from 768px upwards) */}
      <nav 
        id="sidebar"
        className={`hidden md:flex flex-col h-screen fixed left-0 top-0 z-40 bg-neutral-950 border-r border-neutral-900 transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-20 lg:w-64'
        }`}
      >
        {/* Brand / Logo Section */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-neutral-900 flex-shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex items-center justify-center p-2 rounded-xl bg-gradient-to-tr from-accent-purple to-accent-blue shadow-lg shadow-accent-purple/20 flex-shrink-0">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            {!isCollapsed && (
              <span 
                className="hidden lg:inline text-base font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-neutral-300 tracking-wide whitespace-nowrap"
              >
                Aether Learn
              </span>
            )}
          </div>
          
          {/* Collapse button - only shown on Desktop (lg >= 1024px) */}
          {!isCollapsed ? (
            <button 
              onClick={() => setIsCollapsed(true)}
              className="hidden lg:flex items-center justify-center h-8 w-8 rounded-lg border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors bg-neutral-900/50"
              aria-label="Collapse Sidebar"
            >
              <ChevronLeft size={16} />
            </button>
          ) : (
            <button 
              onClick={() => setIsCollapsed(false)}
              className="hidden lg:flex items-center justify-center h-8 w-8 rounded-lg border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors bg-neutral-900/50"
              aria-label="Expand Sidebar"
            >
              <ChevronRight size={16} />
            </button>
          )}
        </div>

        {/* Navigation items list */}
        <div className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full relative flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors group focus:outline-none ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePillDesktop"
                    className="absolute inset-0 bg-neutral-900 border border-neutral-800/80 rounded-xl"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
                
                <Icon className={`h-5 w-5 z-10 transition-colors ${
                  isActive ? 'text-accent-purple' : 'text-neutral-400 group-hover:text-neutral-200'
                }`} />
                
                {!isCollapsed && (
                  <span className="hidden lg:inline z-10 whitespace-nowrap transition-opacity duration-300">
                    {item.label}
                  </span>
                )}

                {/* Tooltip visible only when collapsed on desktop */}
                {(isCollapsed || !isActive) && (
                  <div className="absolute left-20 scale-0 group-hover:scale-100 transition-all duration-150 origin-left bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 px-3 py-2 rounded-lg whitespace-nowrap z-50 shadow-xl opacity-0 group-hover:opacity-100">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer User Details */}
        <div className="p-4 border-t border-neutral-900 flex-shrink-0">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-900/40 transition-colors cursor-pointer group relative">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-accent-purple/30 to-accent-blue/30 border border-accent-purple/20 flex items-center justify-center text-sm font-bold text-accent-purple flex-shrink-0">
              JD
            </div>
            {!isCollapsed && (
              <div className="hidden lg:block overflow-hidden transition-opacity duration-300">
                <h4 className="text-xs font-semibold text-neutral-200 truncate">John Doe</h4>
                <p className="text-[10px] text-neutral-500 truncate">john.doe@aether.edu</p>
              </div>
            )}

            {isCollapsed && (
              <div className="absolute left-16 bottom-2 scale-0 group-hover:scale-100 transition-all duration-150 origin-left bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 p-2.5 rounded-lg whitespace-nowrap z-50 shadow-xl opacity-0 group-hover:opacity-100">
                <p className="font-semibold">John Doe</p>
                <p className="text-[10px] text-neutral-500">john.doe@aether.edu</p>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
