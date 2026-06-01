import { getCourses } from '@/lib/supabase';
import BentoGrid from '@/components/BentoGrid';
import HeroTile from '@/components/HeroTile';
import CourseTile from '@/components/CourseTile';
import ActivityTile from '@/components/ActivityTile';
import { Bell, Search, AlertCircle, Info, Database } from 'lucide-react';

export const revalidate = 0; // Disable static caching so we always fetch fresh data from Supabase

export default async function DashboardPage() {
  const { data: courses, isFallback, error } = await getCourses();

  return (
    <div className="flex-1 min-h-screen flex flex-col">
      {/* Top Header bar */}
      <header className="h-20 border-b border-neutral-900 flex items-center justify-between px-6 md:px-8 relative z-10 bg-neutral-950/40 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold tracking-tight text-neutral-100 font-sans">
            Learning Portal
          </h1>
          
          {/* Status Badge */}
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

        {/* Action icons & profile mock */}
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-neutral-500" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              className="bg-neutral-900/50 hover:bg-neutral-900 focus:bg-neutral-900 border border-neutral-900 focus:border-neutral-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-neutral-200 outline-none w-48 focus:w-64 transition-all duration-300 placeholder-neutral-500"
            />
          </div>

          <button className="h-9 w-9 rounded-xl border border-neutral-900 hover:border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors relative cursor-pointer">
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-accent-purple" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 py-4 md:py-6 lg:py-8 overflow-y-auto">
        
        {/* Supabase Error / Fallback Status Banner */}
        {isFallback && error && (
          <div className="mx-4 md:mx-6 lg:mx-8 mb-6 p-4 rounded-2xl bg-amber-950/10 border border-amber-900/30 flex items-start gap-3 text-amber-400/90 text-xs">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-amber-300">Using simulated dataset</p>
              <p className="mt-0.5 leading-relaxed text-amber-400/70">{error}</p>
            </div>
          </div>
        )}

        {/* Bento Grid layout with staggered items */}
        <BentoGrid>
          {/* Greeting Hero card (spans 2 columns) */}
          <HeroTile />

          {/* Render Course cards dynamically fetched from Supabase */}
          {courses.map((course) => (
            <CourseTile key={course.id} course={course} />
          ))}

          {/* Activity Matrix card (spans all columns) */}
          <ActivityTile />
        </BentoGrid>
      </div>
    </div>
  );
}
