import ContactForm from "@/components/website/contact/contact-form";
import ContactInfo from "@/components/website/contact/contact-info";
import { getContact } from "@/lib/contact-actions";
import { Suspense } from "react";
import ContactSkeleton from "@/components/website/contact/skeletons/contact-skeleton";
import MapSection from "@/components/website/contact/map-section";

export const dynamic = "force-dynamic";

export default async function Contact() {
  const contactInfoPromise = getContact();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      <div className="relative overflow-hidden bg-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Get in{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              We&apos;re here to help you find the perfect medical equipment
              solutions for your healthcare facility.
            </p>
          </div>
        </div>
      </div>

      <Suspense fallback={<ContactSkeleton />}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            <ContactInfo contactInfoPromise={contactInfoPromise} />

            <ContactForm />
          </div>
        </div>

        <MapSection />
      </Suspense>
    </div>
  );
}
