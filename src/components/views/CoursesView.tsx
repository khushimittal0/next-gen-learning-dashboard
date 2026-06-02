'use client';

import { useState } from 'react';
import { Course } from '@/lib/supabase';
import CourseTile from '../CourseTile';
import { Search, BookOpen } from 'lucide-react';

interface CoursesViewProps {
  courses: Course[];
}

export default function CoursesView({ courses }: CoursesViewProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    if (filter === 'all') return matchesSearch;
    if (filter === 'active') return matchesSearch && course.progress < 100;
    if (filter === 'completed') return matchesSearch && course.progress === 100;
    return matchesSearch;
  });

  return (
    <div className="space-y-8 p-1">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-accent-purple/10 text-accent-purple border border-accent-purple/20 flex items-center justify-center flex-shrink-0">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-neutral-100">My Active Courses</h1>
            <p className="text-[11px] text-neutral-500 font-medium">Track progress and resume your dynamic learning programs</p>
          </div>
        </div>

        {/* Dynamic Search */}
        <div className="relative flex items-center">
          <Search className="absolute left-3 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search programs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-neutral-900/50 hover:bg-neutral-900 focus:bg-neutral-900 border border-neutral-900 focus:border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-xs text-neutral-200 outline-none w-full sm:w-60 transition-all duration-300 placeholder-neutral-500"
          />
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex gap-2 border-b border-neutral-900 pb-3">
        {(['all', 'active', 'completed'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`text-xs font-semibold px-4 py-2 rounded-xl border transition-all cursor-pointer ${
              filter === type
                ? 'bg-neutral-900 text-white border-neutral-800'
                : 'text-neutral-400 border-transparent hover:text-neutral-200'
            }`}
          >
            {type === 'all' && 'All Paths'}
            {type === 'active' && 'In Progress'}
            {type === 'completed' && 'Completed'}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseTile key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-neutral-900/20 border border-neutral-900/40 rounded-3xl noise-overlay relative overflow-hidden">
          <p className="text-sm text-neutral-500 relative z-10">No learning programs match your search query.</p>
        </div>
      )}
    </div>
  );
}
