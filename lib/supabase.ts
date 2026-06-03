import { createClient } from "@supabase/supabase-js";
import type { Course } from "@/types";

// Server-side only — never import in client components
export function createServerSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Missing Supabase environment variables. Check NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  return createClient(supabaseUrl, supabaseKey);
}

export async function fetchCourses(): Promise<Course[]> {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase
    .from("courses")
    .select("id, title, progress, icon_name, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    // Surface to error boundary in the UI rather than crashing silently
    throw new Error(`Failed to fetch courses: ${error.message}`);
  }

  return data ?? [];
}
