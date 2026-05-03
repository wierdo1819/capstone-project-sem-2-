/**
 * components/ui/SkeletonLoader.jsx
 * Animated placeholder shown while data is loading.
 * Better UX than a spinner — users see the shape of incoming content.
 */
export function SkeletonCard() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 animate-pulse">
      <div className="h-3 bg-gray-800 rounded w-1/3 mb-3" />
      <div className="h-8 bg-gray-800 rounded w-1/2 mb-2" />
      <div className="h-3 bg-gray-800 rounded w-2/3" />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 p-4 border-b border-gray-800 animate-pulse">
      <div className="h-3 bg-gray-800 rounded w-8" />
      <div className="h-3 bg-gray-800 rounded flex-1" />
      <div className="h-5 bg-gray-800 rounded-full w-16" />
      <div className="h-5 bg-gray-800 rounded-full w-20" />
      <div className="h-3 bg-gray-800 rounded w-24" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </div>
  );
}
