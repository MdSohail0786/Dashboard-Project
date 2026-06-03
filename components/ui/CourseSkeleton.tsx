export function CourseSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="skeleton rounded-2xl h-40"
          style={{ animationDelay: `${i * 120}ms` }}
        />
      ))}
    </>
  );
}
