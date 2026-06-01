import BentoSkeleton from '@/components/SkeletonTile';

export default function Loading() {
  return (
    <div className="flex-1 w-full min-h-screen bg-mesh-grid bg-neutral-950 text-neutral-100 flex flex-col md:pl-20 lg:pl-64">
      {/* Top Navigation Spacer to match dashboard page headers */}
      <header className="h-20 border-b border-neutral-900 flex items-center justify-between px-6 md:px-8">
        <div className="h-6 bg-neutral-900 animate-pulse rounded-full w-48" />
        <div className="h-6 bg-neutral-900 animate-pulse rounded-full w-24" />
      </header>
      
      {/* Content skeleton grid */}
      <div className="flex-1 w-full py-4 md:py-6 lg:py-8">
        <BentoSkeleton />
      </div>
    </div>
  );
}
