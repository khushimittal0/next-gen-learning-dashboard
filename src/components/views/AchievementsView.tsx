'use client';

import { motion } from 'framer-motion';
import { Award, Shield, Zap, Target, Star, Brain } from 'lucide-react';

const badges = [
  { id: 'b1', title: '7-Day Streak Master', desc: 'Code for 7 consecutive days to build muscle memory.', unlocked: true, icon: Zap, color: 'text-amber-400 bg-amber-950/20 border-amber-800/30' },
  { id: 'b2', title: 'React Architect', desc: 'Reach 75% or higher progress in the Advanced React course.', unlocked: true, icon: Brain, color: 'text-purple-400 bg-purple-950/20 border-purple-800/30' },
  { id: 'b3', title: 'Algorithm Champ', desc: 'Reach 90% or higher progress in Data Structures & Algorithms.', unlocked: true, icon: Target, color: 'text-blue-400 bg-blue-950/20 border-blue-800/30' },
  { id: 'b4', title: 'Creative Designer', desc: 'Reach 50% or higher progress in Creative Coding with WebGL.', unlocked: false, icon: Star, color: 'text-emerald-400 bg-emerald-950/20 border-emerald-800/30' },
  { id: 'b5', title: 'Platform Veteran', desc: 'Accumulate a total of 100 tracked learning hours.', unlocked: false, icon: Shield, color: 'text-rose-400 bg-rose-950/20 border-rose-800/30' },
];

export default function AchievementsView() {
  return (
    <div className="space-y-8 p-1">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
          <Award className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-100">Achievements Hub</h1>
          <p className="text-[11px] text-neutral-500 font-medium">Unlock badges by completing courses, tasks, and consistency challenges</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {badges.map((badge, idx) => {
          const Icon = badge.icon;
          return (
            <motion.article
              key={badge.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, type: 'spring', stiffness: 100 }}
              whileHover={badge.unlocked ? { y: -4, scale: 1.02 } : {}}
              className={`glass-card rounded-3xl p-6 border-neutral-900 bg-gradient-to-br from-neutral-900/40 via-neutral-950/10 to-transparent flex flex-col items-center text-center relative overflow-hidden ${
                !badge.unlocked ? 'opacity-50 select-none' : 'cursor-pointer'
              }`}
            >
              {/* Grain shader texture */}
              <div className="noise-overlay" />
              {badge.unlocked && (
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/5 rounded-full blur-2xl pointer-events-none" />
              )}

              {/* Badge Emblem Shape */}
              <div className={`h-14 w-14 rounded-2xl border flex items-center justify-center mb-4 ${badge.color}`}>
                <Icon size={24} className={badge.unlocked ? 'animate-pulse' : ''} />
              </div>

              {/* Title and Descriptions */}
              <h3 className="text-xs font-bold text-neutral-200">{badge.title}</h3>
              <p className="text-[10px] text-neutral-500 font-medium mt-1 leading-normal max-w-[200px]">
                {badge.desc}
              </p>

              {/* Locked/Unlocked statuses */}
              <div className="mt-4">
                {badge.unlocked ? (
                  <span className="text-[8px] font-extrabold text-accent-emerald bg-accent-emerald/10 border border-accent-emerald/20 px-2.5 py-1 rounded-full tracking-wider">
                    UNLOCKED
                  </span>
                ) : (
                  <span className="text-[8px] font-extrabold text-neutral-500 bg-neutral-900 border border-neutral-850 px-2.5 py-1 rounded-full tracking-wider">
                    LOCKED
                  </span>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
