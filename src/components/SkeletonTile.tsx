import React from 'react';

const pulseClass = "animate-pulse bg-neutral-900/60 border border-neutral-900/80 rounded-3xl p-5 md:p-6 flex flex-col justify-between relative overflow-hidden";

export function HeroSkeleton() {
  return (
    <div className={`${pulseClass} col-span-1 md:col-span-2 min-h-[220px]`}>
      <div className="space-y-4">
        {/* Subtitle */}
        <div className="h-3 bg-neutral-850 rounded-full w-24" />
        {/* Title */}
        <div className="h-8 bg-neutral-850 rounded-full w-2/3" />
        {/* Paragraph */}
        <div className="h-3 bg-neutral-850 rounded-full w-3/4" />
      </div>
      
      {/* Footer Streak */}
      <div className="flex justify-between items-center mt-6 pt-5 border-t border-neutral-900/40">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-neutral-850" />
          <div className="space-y-2">
            <div className="h-4 bg-neutral-850 rounded-full w-10" />
            <div className="h-3 bg-neutral-850 rounded-full w-20" />
          </div>
        </div>
        <div className="h-8 bg-neutral-850 rounded-xl w-24" />
      </div>
    </div>
  );
}

export function CourseSkeleton() {
  return (
    <div className={`${pulseClass} col-span-1 min-h-[195px]`}>
      <div>
        <div className="flex justify-between items-center mb-4">
          <div className="h-10 w-10 rounded-xl bg-neutral-850" />
          <div className="h-7 w-7 rounded-lg bg-neutral-850" />
        </div>
        
        <div className="space-y-2.5">
          <div className="h-4 bg-neutral-850 rounded-full w-5/6" />
          <div className="h-4 bg-neutral-850 rounded-full w-1/2" />
        </div>
      </div>
      
      <div className="mt-5">
        <div className="flex justify-between mb-2">
          <div className="h-3 bg-neutral-850 rounded-full w-12" />
          <div className="h-3 bg-neutral-850 rounded-full w-8" />
        </div>
        <div className="h-1.5 bg-neutral-850 rounded-full w-full" />
      </div>
    </div>
  );
}

export function ActivitySkeleton() {
  return (
    <div className={`${pulseClass} col-span-1 md:col-span-2 lg:col-span-3 min-h-[240px]`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-neutral-850" />
          <div className="space-y-2">
            <div className="h-4 bg-neutral-850 rounded-full w-28" />
            <div className="h-3 bg-neutral-850 rounded-full w-48" />
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="h-8 bg-neutral-850 rounded-lg w-16" />
          <div className="h-8 bg-neutral-850 rounded-lg w-16" />
          <div className="h-8 bg-neutral-850 rounded-lg w-16" />
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="w-full bg-neutral-950 border border-neutral-900/60 rounded-2xl p-4 min-h-[90px] flex flex-col justify-between gap-3">
        <div className="h-3 bg-neutral-850 rounded-full w-32" />
        <div className="flex gap-1 justify-between overflow-hidden opacity-50">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1">
              {Array.from({ length: 7 }).map((_, j) => (
                <div key={j} className="h-2 w-2 rounded-[1.5px] bg-neutral-850" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BentoSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-6 lg:p-8 w-full max-w-[1400px] mx-auto pb-24 md:pb-8">
      <HeroSkeleton />
      <CourseSkeleton />
      <CourseSkeleton />
      <CourseSkeleton />
      <CourseSkeleton />
      <ActivitySkeleton />
    </div>
  );
}
