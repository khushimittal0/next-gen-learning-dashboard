import { createClient } from '@supabase/supabase-js';

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

export const MOCK_COURSES: Course[] = [
  {
    id: "c1",
    title: "Advanced React Patterns",
    progress: 78,
    icon_name: "Atom",
    created_at: new Date().toISOString()
  },
  {
    id: "c2",
    title: "Creative Coding with WebGL",
    progress: 45,
    icon_name: "Sparkles",
    created_at: new Date().toISOString()
  },
  {
    id: "c3",
    title: "Data Structures & Algorithms",
    progress: 92,
    icon_name: "Binary",
    created_at: new Date().toISOString()
  },
  {
    id: "c4",
    title: "Futuristic UI Design Systems",
    progress: 60,
    icon_name: "Palette",
    created_at: new Date().toISOString()
  }
];

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function getCourses(): Promise<{ data: Course[]; isFallback: boolean; error: string | null }> {
  // Add a artificial slight delay to demonstrate the elegant skeleton loading states
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (!supabase) {
    return {
      data: MOCK_COURSES,
      isFallback: true,
      error: "Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY) are not set. Loaded local demo data."
    };
  }

  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error("Supabase request error:", error);
      return {
        data: MOCK_COURSES,
        isFallback: true,
        error: `Supabase query error: ${error.message}. Loaded local demo data.`
      };
    }

    if (!data || data.length === 0) {
      return {
        data: MOCK_COURSES,
        isFallback: true,
        error: "Supabase courses table is empty. Loaded seed demo data."
      };
    }

    return {
      data: data as Course[],
      isFallback: false,
      error: null
    };
  } catch (err: any) {
    console.error("Supabase connection exception:", err);
    return {
      data: MOCK_COURSES,
      isFallback: true,
      error: `Could not connect to Supabase: ${err.message || 'Unknown network error'}. Loaded local demo data.`
    };
  }
}
