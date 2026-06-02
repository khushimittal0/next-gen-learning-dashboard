'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Clock, CheckCircle2, Star } from 'lucide-react';

export default function AnalyticsView() {
  const stats = [
    { label: 'Weekly Study Time', value: '14.2 hrs', change: '+12% this week', icon: Clock, color: 'text-purple-400 bg-purple-950/20' },
    { label: 'Exercises Completed', value: '142 modules', change: '+8 modules today', icon: CheckCircle2, color: 'text-blue-400 bg-blue-950/20' },
    { label: 'Global Ranking', value: 'Top 3%', change: '+0.5% in leaderboard', icon: Star, color: 'text-amber-400 bg-amber-950/20' },
  ];

  const subjects = [
    { name: 'Advanced React Coding', value: 78, color: 'from-purple-500 to-indigo-500 shadow-purple-500/20' },
    { name: 'WebGL & Creative Design', value: 45, color: 'from-cyan-500 to-blue-500 shadow-blue-500/20' },
    { name: 'Data Structures & Logic', value: 92, color: 'from-emerald-500 to-teal-500 shadow-emerald-500/20' },
  ];

  return (
    <div className="space-y-8 p-1">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-accent-blue/10 text-accent-blue border border-accent-blue/20 flex items-center justify-center flex-shrink-0">
          <TrendingUp className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-100">Analytics & Progress</h1>
          <p className="text-[11px] text-neutral-500 font-medium">Detailed metrics about your coding speed and curriculum coverage</p>
        </div>
      </div>

      {/* Stats Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card rounded-3xl p-5 border-neutral-900 bg-gradient-to-br from-neutral-900/30 to-transparent flex flex-col justify-between"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">{stat.label}</span>
                <div className={`h-8 w-8 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon size={16} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-neutral-100 font-mono leading-none">{stat.value}</h3>
                <span className="text-[9px] font-bold text-accent-emerald bg-accent-emerald/10 border border-accent-emerald/20 px-2 py-0.5 rounded-full inline-block mt-2">
                  {stat.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Grid containing Chart and Strengths */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Chart */}
        <div className="glass-card rounded-3xl p-5 md:p-6 border-neutral-900 lg:col-span-2 bg-gradient-to-br from-neutral-900/30 to-transparent">
          <h3 className="text-xs font-bold text-neutral-200 mb-4">Weekly Study Graph</h3>
          <div className="h-44 w-full flex items-end justify-between gap-2.5 mt-6 px-1">
            {[4, 2.5, 6, 8, 3, 5, 1.5].map((val, idx) => {
              const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
              const pct = (val / 8) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="text-[9px] font-bold font-mono text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity duration-150 mb-1">
                    {val}h
                  </div>
                  <div className="w-full bg-neutral-950 rounded-lg overflow-hidden h-[120px] flex flex-col justify-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ type: 'spring', stiffness: 100, delay: idx * 0.05 }}
                      className="w-full bg-gradient-to-t from-accent-purple to-accent-blue rounded-t-lg shadow-lg group-hover:from-accent-purple/90 group-hover:to-accent-blue/90"
                    />
                  </div>
                  <span className="text-[9px] font-semibold text-neutral-600 mt-1">{days[idx]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Core Strengths */}
        <div className="glass-card rounded-3xl p-5 md:p-6 border-neutral-900 bg-gradient-to-br from-neutral-900/30 to-transparent flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-neutral-200 mb-4">Subject Focus</h3>
            <div className="space-y-4 mt-6">
              {subjects.map((sub) => (
                <div key={sub.name} className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-neutral-400">
                    <span>{sub.name}</span>
                    <span className="font-mono">{sub.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-950 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${sub.value}%` }}
                      transition={{ type: 'spring', stiffness: 80, delay: 0.2 }}
                      className={`h-full rounded-full bg-gradient-to-r ${sub.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
