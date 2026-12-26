export default function ContactSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information Skeleton */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded-md w-48 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded-md w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded-md w-3/4 animate-pulse"></div>
          </div>

          {/* Contact Cards Skeleton */}
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-md shadow-lg p-6 border border-gray-100"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-gray-200 rounded-md p-3 w-12 h-12 animate-pulse"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-5 bg-gray-200 rounded w-24 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Skeleton */}
        <div className="bg-white rounded-md shadow-lg p-8 border border-gray-100">
          <div className="h-8 bg-gray-200 rounded-md w-48 mb-6 animate-pulse"></div>

          <div className="space-y-6">
            {/* Name and Email Fields */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
                <div className="h-10 bg-gray-200 rounded-md animate-pulse"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
                <div className="h-10 bg-gray-200 rounded-md animate-pulse"></div>
              </div>
            </div>

            {/* Phone Field */}
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
              <div className="h-10 bg-gray-200 rounded-md animate-pulse"></div>
            </div>

            {/* Subject Field */}
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
              <div className="h-10 bg-gray-200 rounded-md animate-pulse"></div>
            </div>

            {/* Message Field */}
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
              <div className="h-32 bg-gray-200 rounded-md animate-pulse"></div>
            </div>

            {/* Submit Button */}
            <div className="h-10 bg-gray-200 rounded-md animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
