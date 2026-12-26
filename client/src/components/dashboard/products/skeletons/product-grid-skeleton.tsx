export default function ProductGridSkeleton() {
  return (
    <>
      <div className="h-11 bg-gray-200 rounded w-1/3 my-3" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="bg-white rounded-md border shadow-sm overflow-hidden animate-pulse"
          >
            {/* Image skeleton */}
            <div className="aspect-square bg-gray-200" />

            {/* Content skeleton */}
            <div className="p-4 space-y-3">
              <div className="h-6 bg-gray-200 rounded w-3/4" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
              </div>

              {/* Buttons skeleton */}
              <div className="flex gap-2 pt-3">
                <div className="h-10 bg-gray-200 rounded flex-1" />
                <div className="h-10 bg-gray-200 rounded flex-1" />
                <div className="h-10 bg-gray-200 rounded w-10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
