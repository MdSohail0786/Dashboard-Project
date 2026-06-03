import { fetchCourses } from "@/lib/supabase";
import { CourseCard } from "./CourseCard";
import { BentoTile } from "@/components/ui/BentoTile";
import { AlertCircle } from "lucide-react";

// Fallback data for demo / when Supabase isn't configured
const DEMO_COURSES = [
  { id: "demo-1", title: "Advanced React Patterns", progress: 74, icon_name: "code-2", created_at: "" },
  { id: "demo-2", title: "System Design Fundamentals", progress: 41, icon_name: "server", created_at: "" },
  { id: "demo-3", title: "TypeScript Deep Dive", progress: 88, icon_name: "file-code", created_at: "" },
  { id: "demo-4", title: "Next.js 14 Mastery", progress: 22, icon_name: "layout-dashboard", created_at: "" },
];

export async function CourseGrid() {
  let courses;
  let isDemo = false;

  try {
    courses = await fetchCourses();
    // If table is empty, fall back gracefully
    if (courses.length === 0) {
      courses = DEMO_COURSES;
      isDemo = true;
    }
  } catch {
    courses = DEMO_COURSES;
    isDemo = true;
  }

  return (
    <>
      {isDemo && (
        <div className="md:col-span-2 lg:col-span-3 flex items-center gap-2 text-xs text-[hsl(var(--ember))] bg-[hsl(var(--ember)/0.08)] border border-[hsl(var(--ember)/0.2)] rounded-xl px-4 py-2.5">
          <AlertCircle size={13} />
          <span>Running with demo data — connect Supabase via <code className="font-mono">.env.local</code> to load live courses.</span>
        </div>
      )}

      {courses.map((course, i) => (
        <CourseCard key={course.id} course={course} index={i} />
      ))}
    </>
  );
}
