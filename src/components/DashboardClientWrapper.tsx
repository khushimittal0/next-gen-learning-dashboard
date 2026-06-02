'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Course } from '@/lib/supabase';
import Sidebar from './Sidebar';
import BentoGrid from './BentoGrid';
import HeroTile from './HeroTile';
import CourseTile from './CourseTile';
import ActivityTile from './ActivityTile';
import CoursesView from './views/CoursesView';
import AchievementsView from './views/AchievementsView';
import AnalyticsView from './views/AnalyticsView';
import SettingsView from './views/SettingsView';
import { AlertCircle, Database, Search, Bell } from 'lucide-react';

interface DashboardClientWrapperProps {
  courses: Course[];
  isFallback: boolean;
  error: string | null;
}

const viewVariants = {
  initial: { opacity: 0, x: 12 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -12 }
} as const;

const viewTransition = {
  type: "tween",
  ease: "easeInOut",
  duration: 0.18
} as const;

export default function DashboardClientWrapper({ courses, isFallback, error }: DashboardClientWrapperProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <BentoGrid key="dashboard">
            <HeroTile />
            {courses.map((course) => (
              <CourseTile key={course.id} course={course} />
            ))}
            <ActivityTile />
          </BentoGrid>
        );
      case 'courses':
        return <CoursesView key="courses" courses={courses} />;
      case 'achievements':
        return <AchievementsView key="achievements" />;
      case 'analytics':
        return <AnalyticsView key="analytics" />;
      case 'settings':
        return <SettingsView key="settings" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-neutral-950 text-neutral-100 font-sans w-full overflow-x-hidden">
      {/* Controlled Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Page Content Container */}
      <div className="flex-1 w-full min-h-screen flex flex-col md:pl-20 lg:pl-64 transition-all duration-300">
        
        {/* Top Header Bar */}
        <header className="h-20 border-b border-neutral-900 flex items-center justify-between px-6 md:px-8 relative z-10 bg-neutral-950/40 backdrop-blur-md flex-shrink-0">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-neutral-100 font-sans">
              Aether Academy
            </h1>
            
            {/* Connection status tag */}
            {isFallback ? (
              <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-semibold py-0.5 px-2 rounded-full">
                <Database size={10} className="animate-pulse" />
                <span>Demo Mode</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 bg-accent-emerald/10 border border-accent-emerald/20 text-accent-emerald text-[10px] font-semibold py-0.5 px-2 rounded-full">
                <Database size={10} />
                <span>Supabase Live</span>
              </div>
            )}
          </div>

          {/* Top Bar Actions */}
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:flex items-center">
              <Search className="absolute left-3 h-4 w-4 text-neutral-500" />
              <input 
                type="text" 
                placeholder="Quick search..." 
                className="bg-neutral-900/50 hover:bg-neutral-900 focus:bg-neutral-900 border border-neutral-900 focus:border-neutral-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-neutral-200 outline-none w-48 focus:w-64 transition-all duration-300 placeholder-neutral-500 font-sans"
              />
            </div>

            <button className="h-9 w-9 rounded-xl border border-neutral-900 hover:border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors relative cursor-pointer">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-accent-purple" />
            </button>
          </div>
        </header>

        {/* Content Dynamic View Panel */}
        <div className="flex-1 overflow-y-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 max-w-7xl w-full mx-auto pb-24 md:pb-8">
          
          {/* Supabase connection warning alerts */}
          {isFallback && error && activeTab === 'dashboard' && (
            <div className="mb-6 p-4 rounded-2xl bg-amber-950/10 border border-amber-900/30 flex items-start gap-3 text-amber-400/90 text-xs">
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-amber-300">Using simulated dataset</p>
                <p className="mt-0.5 leading-relaxed text-amber-400/70">{error}</p>
              </div>
            </div>
          )}

          {/* Sliding page transition */}
          <AnimatePresence mode="wait">
            <motion.main
              key={activeTab}
              variants={viewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={viewTransition}
              className="w-full h-full"
            >
              {renderActiveView()}
            </motion.main>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
