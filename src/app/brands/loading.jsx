export default function Loading() {
  return (
    <div className="w-full md:max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <div className="h-10 bg-base-300 rounded w-56 mx-auto mb-4 animate-pulse" />
        <div className="h-4 bg-base-300 rounded w-80 max-w-full mx-auto animate-pulse" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-base-200 p-6 bg-base-100">
            <div className="h-14 w-14 rounded-2xl bg-base-300 mx-auto mb-4 animate-pulse" />
            <div className="h-4 bg-base-300 rounded w-3/4 mx-auto mb-2 animate-pulse" />
            <div className="h-3 bg-base-300 rounded w-2/3 mx-auto animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
