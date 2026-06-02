import { getCourses } from '@/lib/supabase';
import DashboardClientWrapper from '@/components/DashboardClientWrapper';

export const revalidate = 0; // Disable static caching so we always fetch fresh data from Supabase

export default async function DashboardPage() {
  const { data: courses, isFallback, error } = await getCourses();

  return (
    <DashboardClientWrapper
      courses={courses}
      isFallback={isFallback}
      error={error}
    />
  );
}
