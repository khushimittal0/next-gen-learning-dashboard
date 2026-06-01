'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, BarChart3, Info } from 'lucide-react';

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

// Generate 24 weeks of contribution data (7 days each)
// Seeded deterministically using mathematical functions to prevent SSR hydration mismatches
const generateContributions = () => {
  const contributions = [];
  
  for (let week = 0; week < 24; week++) {
    const days = [];
    for (let day = 0; day < 7; day++) {
      // Create a deterministic pseudo-random value based on the grid index
      const seed = (week * 7 + day) + 5;
      const pseudoRand = Math.abs(Math.sin(seed) * 1000) % 1;
      
      let level = 0;
      if (pseudoRand > 0.88) level = 4;
      else if (pseudoRand > 0.72) level = 3;
      else if (pseudoRand > 0.52) level = 2;
      else if (pseudoRand > 0.28) level = 1;
      
      // Add deterministic cluster styling for a realistic layout
      if (week > 4 && week < 9 && pseudoRand > 0.15) {
        level = Math.max(level, 2);
      }
      if (week > 15 && week < 19 && pseudoRand > 0.25) {
        level = Math.max(level, 3);
      }
      
      days.push({
        day,
        level,
        count: level === 0 ? 0 : level * 2 + Math.floor(pseudoRand * 3)
      });
    }
    contributions.push({ week, days });
  }
  return contributions;
};

const contributionData = generateContributions();

export default function ActivityTile() {
  const [hoveredSquare, setHoveredSquare] = useState<{ week: number; day: number; count: number } | null>(null);

  const getLevelColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-neutral-900 border border-neutral-850 hover:bg-neutral-800/60';
      case 1: return 'bg-accent-purple/20 border border-accent-purple/30 shadow-[0_0_4px_rgba(168,85,247,0.05)]';
      case 2: return 'bg-accent-purple/40 border border-accent-purple/50 shadow-[0_0_6px_rgba(168,85,247,0.1)]';
      case 3: return 'bg-accent-purple/70 border border-accent-purple/80 shadow-[0_0_10px_rgba(168,85,247,0.2)]';
      case 4: return 'bg-accent-purple border border-accent-purple shadow-[0_0_15px_rgba(168,85,247,0.4)]';
      default: return 'bg-neutral-900 border border-neutral-850';
    }
  };

  const getDayLabel = (day: number) => {
    const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return labels[day];
  };

  return (
    <motion.section
      variants={itemVariants}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={hoverTransition}
      className="glass-card col-span-1 md:col-span-2 lg:col-span-3 rounded-3xl p-5 md:p-6 lg:p-8 flex flex-col justify-between bg-gradient-to-br from-neutral-900/40 via-neutral-950/20 to-accent-blue/5 border-neutral-900 hover:shadow-2xl hover:shadow-accent-blue/5 transition-all duration-300 group cursor-pointer"
    >
      {/* Texture overlay */}
      <div className="noise-overlay" />
      
      {/* Dynamic Background Radial Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent-blue/5 rounded-full blur-[90px] pointer-events-none group-hover:bg-accent-blue/10 transition-colors duration-500" />

      {/* Header Info and Statistics */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-accent-blue/10 text-accent-blue border border-accent-blue/20 flex items-center justify-center flex-shrink-0">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-neutral-200 tracking-tight leading-tight">Contribution Grid</h2>
            <p className="text-[10px] text-neutral-500 font-medium">Frequency of finished lessons & projects</p>
          </div>
        </div>

        {/* Stats Blocks */}
        <div className="flex gap-5 text-xs border-l border-neutral-900 pl-0 sm:pl-5">
          <div>
            <span className="text-[9px] text-neutral-500 font-medium block uppercase tracking-wider">Lessons Finished</span>
            <span className="text-xs font-bold text-neutral-200 font-mono mt-0.5 block">142</span>
          </div>
          <div>
            <span className="text-[9px] text-neutral-500 font-medium block uppercase tracking-wider">Hours Tracked</span>
            <span className="text-xs font-bold text-neutral-200 font-mono mt-0.5 block">36.5 hrs</span>
          </div>
          <div>
            <span className="text-[9px] text-neutral-500 font-medium block uppercase tracking-wider">Completion Frequency</span>
            <span className="text-xs font-bold text-accent-emerald font-mono mt-0.5 block">94%</span>
          </div>
        </div>
      </div>

      {/* Grid Container (Scrollable on small screens) */}
      <div className="relative z-10 w-full overflow-x-auto pb-3">
        <div className="flex items-start gap-2.5 min-w-[620px] select-none">
          {/* Days labels */}
          <div className="grid grid-rows-7 gap-1 mt-6 text-[9px] font-semibold text-neutral-600 h-[84px] justify-items-end pr-1 w-6">
            <span>Mon</span>
            <span className="invisible">Tue</span>
            <span>Wed</span>
            <span className="invisible">Thu</span>
            <span>Fri</span>
            <span className="invisible">Sat</span>
            <span className="invisible">Sun</span>
          </div>

          {/* Main activity matrix */}
          <div className="flex flex-col gap-1.5 flex-1">
            {/* Months Header */}
            <div className="flex justify-between text-[9px] font-semibold text-neutral-600 px-1 mb-1 font-sans">
              <span>December</span>
              <span>January</span>
              <span>February</span>
              <span>March</span>
              <span>April</span>
              <span>May</span>
            </div>

            {/* Squares */}
            <div className="flex gap-1">
              {contributionData.map((weekData) => (
                <div key={weekData.week} className="grid grid-rows-7 gap-1 w-[11px] h-[84px]">
                  {weekData.days.map((dayData) => (
                    <div
                      key={dayData.day}
                      onMouseEnter={() => setHoveredSquare({
                        week: weekData.week,
                        day: dayData.day,
                        count: dayData.count
                      })}
                      onMouseLeave={() => setHoveredSquare(null)}
                      className={`h-[11px] w-[11px] rounded-[3px] transition-all duration-150 cursor-pointer ${getLevelColor(dayData.level)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid footer, Legend & Tooltip rendering */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-white/[0.04] text-[10px] text-neutral-500 font-medium">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          <span>Active 4 hours ago</span>
        </div>

        {/* Legend block */}
        <div className="flex items-center gap-1">
          <span>Less</span>
          <div className="h-2.5 w-2.5 rounded-[2px] bg-neutral-900 border border-neutral-850" />
          <div className="h-2.5 w-2.5 rounded-[2px] bg-accent-purple/20 border border-accent-purple/30" />
          <div className="h-2.5 w-2.5 rounded-[2px] bg-accent-purple/50 border border-accent-purple/65" />
          <div className="h-2.5 w-2.5 rounded-[2px] bg-accent-purple" />
          <span>More</span>
        </div>

        {/* Tooltip Overlay */}
        <AnimatePresence>
          {hoveredSquare && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              className="absolute bottom-14 left-1/2 -translate-x-1/2 bg-neutral-950 border border-neutral-850 text-[10px] text-neutral-200 py-1.5 px-3 rounded-lg shadow-2xl flex items-center gap-1.5 z-20 pointer-events-none"
            >
              <Info size={11} className="text-accent-blue" />
              <span>
                {hoveredSquare.count === 0 
                  ? 'No completion' 
                  : `${hoveredSquare.count} actions finished`
                } on {getDayLabel(hoveredSquare.day)} (Week {hoveredSquare.week + 1})
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
