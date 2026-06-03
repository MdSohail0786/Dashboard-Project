export default function DashboardLoading() {
  return (
    <div className="p-6 md:p-8 grid gap-4 grid-cols-1 lg:grid-cols-3 auto-rows-auto">
      {/* Hero skeleton */}
      <div className="skeleton rounded-2xl h-44 lg:col-span-2" />
      {/* Streak skeleton */}
      <div className="skeleton rounded-2xl h-44" />
      {/* Course skeletons */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="skeleton rounded-2xl h-40" />
      ))}
      {/* Activity skeleton */}
      <div className="skeleton rounded-2xl h-52 lg:col-span-3" />
    </div>
  );
}
