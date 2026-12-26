import { Card, CardHeader, CardContent } from "@/components/ui/card";

export default function CompanyFormSkeleton() {
  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50/30 p-6 animate-pulse">
        <div className="space-y-4">
          {/* Header */}
          <div className="space-y-2">
            <div className="h-6 w-40 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-64 bg-gray-200 rounded animate-pulse" />
          </div>

          <Card className="p-0 border-none shadow-lg bg-white/80 backdrop-blur-sm overflow-hidden">
            {/* Card Header */}
            <CardHeader className="bg-linear-to-r from-slate-50 to-blue-50/50 border-none p-6 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-md animate-pulse" />
                <div className="space-y-2">
                  <div className="h-5 w-40 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 w-60 bg-gray-200 rounded animate-pulse" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="px-8">
              <div className="space-y-6">
                {/* Company Name */}
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-gray-200 rounded" />
                  <div className="h-10 w-full bg-gray-200 rounded-md" />
                </div>

                {/* Company Description */}
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-gray-200 rounded" />
                  <div className="h-10 w-full bg-gray-200 rounded-md" />
                </div>

                {/* Image Upload */}
                <div className="space-y-3">
                  <div className="h-4 w-40 bg-gray-200 rounded" />

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-90">
                    {/* Upload Box */}
                    <div className="border-2 border-dashed border-gray-200 rounded-md flex items-center justify-center">
                      <div className="space-y-2 text-center">
                        <div className="h-8 w-8 bg-gray-200 rounded mx-auto" />
                        <div className="h-3 w-40 bg-gray-200 rounded mx-auto" />
                        <div className="h-3 w-32 bg-gray-200 rounded mx-auto" />
                      </div>
                    </div>

                    {/* Image Preview */}
                    <div className="rounded-md border border-gray-200 bg-gray-200 w-full h-full" />
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 py-8">
                  <div className="h-11 w-full bg-gray-200 rounded" />
                  <div className="h-11 w-full bg-gray-200 rounded" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
