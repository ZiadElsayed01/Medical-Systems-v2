export default function AboutSkeleton() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50/30 animate-pulse">
      <div className="space-y-4">
        <div className="p-0 shadow-lg bg-white/80 backdrop-blur-sm overflow-hidden rounded-md">
          {/* Header */}
          <div className="bg-linear-to-r from-slate-50 to-blue-50/50 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-md animate-pulse" />
              <div className="h-5 w-40 bg-gray-200 rounded-md animate-pulse" />
            </div>
          </div>

          {/* Content */}
          <div className="px-8 py-6 space-y-6">
            {/* Field 1 */}
            <div className="space-y-2">
              <div className="h-4 w-40 bg-gray-200 rounded animate-pulse" />
              <div className="h-28 w-full bg-gray-200 rounded-md animate-pulse" />
            </div>

            {/* Field 2 */}
            <div className="space-y-2">
              <div className="h-4 w-56 bg-gray-200 rounded animate-pulse" />
              <div className="h-28 w-full bg-gray-200 rounded-md animate-pulse" />
            </div>

            {/* Field 3 */}
            <div className="space-y-2">
              <div className="h-4 w-44 bg-gray-200 rounded animate-pulse" />
              <div className="h-28 w-full bg-gray-200 rounded-md animate-pulse" />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 py-6">
              <div className="h-10 w-full bg-gray-200 rounded-md animate-pulse" />
              <div className="h-10 w-full bg-gray-200 rounded-md animate-pulse" />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
