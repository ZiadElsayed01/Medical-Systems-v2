import { ContactForm } from "@/components/dashboard/contact/contact-form";
import ContactSkeleton from "@/components/dashboard/contact/skeletons/contact-form-skeleton";
import { getContact } from "@/lib/contact-actions";
import { Suspense } from "react";

export default async function ContactPage() {
  const contactPromise = getContact();
  return (
    <div className="px-6 py-6 space-y-4 w-full">
      <div>
        <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Contact Information
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          Manage your organization&apos;s contact information
        </p>
      </div>

      <Suspense fallback={<ContactSkeleton />}>
        <ContactForm contactPromise={contactPromise} />
      </Suspense>
    </div>
  );
}
