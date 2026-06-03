import { Suspense } from "react";
import { HeroTile } from "@/components/dashboard/HeroTile";
import { CourseGrid } from "@/components/dashboard/CourseGrid";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { CourseSkeleton } from "@/components/ui/CourseSkeleton";
import { BentoGrid } from "@/components/dashboard/BentoGrid";

export default function DashboardPage() {
  return (
    <BentoGrid>
      {/* Hero - spans full width on desktop */}
      <HeroTile />

      {/* Courses - fetched from Supabase, wrapped in Suspense */}
      <Suspense fallback={<CourseSkeleton />}>
        <CourseGrid />
      </Suspense>

      {/* Activity graph */}
      <ActivityTile />
    </BentoGrid>
  );
}
