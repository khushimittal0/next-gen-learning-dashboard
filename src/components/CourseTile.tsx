'use client';

import { motion } from 'framer-motion';
import { DynamicIcon } from './ui/DynamicIcon';
import { Course } from '@/lib/supabase';
import { ChevronRight } from 'lucide-react';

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

interface CourseTileProps {
  course: Course;
}

export default function CourseTile({ course }: CourseTileProps) {
  const { title, progress, icon_name, id } = course;

  // Dynamically assign thematic glow gradients and color schemes based on the course ID
  const getThematicColors = (courseId: string) => {
    // Generate a simple hash code from the courseId string
    const hash = courseId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const themeIndex = hash % 4;

    switch (themeIndex) {
      case 0: // Purple Nebula theme
        return {
          textColor: 'text-purple-400',
          gradientBg: 'from-purple-950/20 via-neutral-950/10 to-indigo-950/10',
          iconBg: 'bg-purple-950/40 text-purple-400 border-purple-800/30',
          progressBar: 'bg-gradient-to-r from-purple-500 to-indigo-500 shadow-purple-500/20',
          badgeText: 'text-purple-300 bg-purple-950/30 border-purple-900/50'
        };
      case 1: // Cyber Blue theme
        return {
          textColor: 'text-blue-400',
          gradientBg: 'from-blue-950/20 via-neutral-950/10 to-cyan-950/10',
          iconBg: 'bg-blue-950/40 text-blue-400 border-blue-800/30',
          progressBar: 'bg-gradient-to-r from-blue-500 to-cyan-500 shadow-blue-500/20',
          badgeText: 'text-blue-300 bg-blue-950/30 border-blue-900/50'
        };
      case 2: // Emerald Grid theme
        return {
          textColor: 'text-emerald-400',
          gradientBg: 'from-emerald-950/20 via-neutral-950/10 to-teal-950/10',
          iconBg: 'bg-emerald-950/40 text-emerald-400 border-emerald-800/30',
          progressBar: 'bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/20',
          badgeText: 'text-emerald-300 bg-emerald-950/30 border-emerald-900/50'
        };
      default: // Amber Flare theme
        return {
          textColor: 'text-amber-400',
          gradientBg: 'from-amber-950/20 via-neutral-950/10 to-orange-950/10',
          iconBg: 'bg-amber-950/40 text-amber-400 border-amber-800/30',
          progressBar: 'bg-gradient-to-r from-amber-500 to-orange-500 shadow-amber-500/20',
          badgeText: 'text-amber-300 bg-amber-950/30 border-amber-900/50'
        };
    }
  };

  const theme = getThematicColors(id);

  return (
    <motion.article
      variants={itemVariants}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={hoverTransition}
      className={`glass-card rounded-3xl p-5 md:p-6 flex flex-col justify-between min-h-[195px] bg-gradient-to-br from-neutral-900/50 ${theme.gradientBg} border-neutral-900 hover:shadow-2xl hover:shadow-neutral-950/50 transition-all duration-300 group cursor-pointer`}
    >
      {/* Dynamic grain/noise texture overlay */}
      <div className="noise-overlay" />

      {/* Header: Course icon and chevron link */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`h-10 w-10 rounded-xl border flex items-center justify-center ${theme.iconBg}`}>
            <DynamicIcon name={icon_name} className="h-5 w-5" />
          </div>
          
          <div className="h-7.5 w-7.5 rounded-lg bg-neutral-900/40 border border-neutral-800/50 flex items-center justify-center text-neutral-500 group-hover:text-white group-hover:border-neutral-700 transition-colors">
            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-200" />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm md:text-base font-bold text-neutral-200 group-hover:text-neutral-100 transition-colors tracking-tight leading-tight line-clamp-2">
          {title}
        </h3>
      </div>

      {/* Progress Area */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-400 mb-1.5">
          <span>Active Progress</span>
          <span className={`${theme.textColor} font-mono`}>{progress}%</span>
        </div>
        
        {/* Animated Progress Bar */}
        <div className="h-1.5 w-full bg-neutral-950 rounded-full overflow-hidden border border-neutral-900/30">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{
              type: "spring",
              stiffness: 85,
              damping: 17,
              delay: 0.25
            }}
            className={`h-full rounded-full ${theme.progressBar}`}
          />
        </div>
      </div>
    </motion.article>
  );
}
