'use client';

import { motion } from 'framer-motion';
import { Flame, Sparkles, Award } from 'lucide-react';

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18
    }
  }
} as const;

const hoverTransition = {
  type: "spring",
  stiffness: 300,
  damping: 20
} as const;

export default function HeroTile() {
  const userName = "Explorer";
  const streakDays = 7;

  return (
    <motion.section
      variants={itemVariants}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={hoverTransition}
      className="glass-card col-span-1 md:col-span-2 rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[220px] bg-gradient-to-br from-neutral-900/40 via-neutral-950/20 to-accent-purple/5 border-neutral-900 hover:shadow-2xl hover:shadow-accent-purple/5 transition-all duration-300 group cursor-pointer"
    >
      {/* Texture Layer */}
      <div className="noise-overlay" />
      
      {/* Background Radial Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-purple/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-accent-purple/10 transition-colors duration-500" />
      
      {/* Welcome Greetings Header */}
      <div className="relative z-10 flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-[10px] md:text-xs font-semibold text-accent-purple uppercase tracking-wider">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Next-Gen Learning Space</span>
        </div>
        
        <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400 tracking-tight mt-1.5">
          Welcome back, {userName}!
        </h1>
        
        <p className="text-xs md:text-sm text-neutral-400 max-w-md mt-1 leading-relaxed">
          You are on track to master your educational goals. Keep up the daily momentum and continue building.
        </p>
      </div>

      {/* Daily Streak Indicator */}
      <div className="relative z-10 flex flex-wrap gap-4 items-center justify-between mt-6 pt-5 border-t border-white/[0.04]">
        <div className="flex items-center gap-3.5">
          <motion.div 
            animate={{ 
              scale: [1, 1.08, 1],
              rotate: [0, 3, -3, 0] 
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 3, 
              ease: "easeInOut" 
            }}
            className="h-11 w-11 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center shadow-lg shadow-orange-500/20 relative overflow-hidden"
          >
            <Flame className="h-5 w-5 text-white fill-amber-300" />
          </motion.div>
          
          <div>
            <div className="text-lg font-black text-neutral-100 flex items-baseline gap-0.5 leading-none">
              <span>{streakDays}</span>
              <span className="text-[10px] font-medium text-neutral-500">Days</span>
            </div>
            <p className="text-[10px] font-medium text-neutral-400 mt-0.5">Daily Learning Streak</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-neutral-900/60 border border-neutral-800/80 rounded-xl py-2 px-3">
          <Award className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-[10px] font-semibold text-neutral-300">Level 8 Scholar</span>
        </div>
      </div>
    </motion.section>
  );
}
