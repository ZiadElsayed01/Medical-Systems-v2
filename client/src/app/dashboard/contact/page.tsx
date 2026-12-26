import { ContactForm } from "@/components/dashboard/contact/contact-form";
import ContactSkeleton from "@/components/dashboard/contact/skeletons/contact-form-skeleton";
import { getContact } from "@/lib/contact-actions";
import { Suspense } from "react";

export default async function ContactPage() {
  const contactPromise = getContact();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold md:text-4xl">
          Contact Information
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage your organization&apos;s contact information
        </p>
      </div>

      <Suspense fallback={<ContactSkeleton />}>
        <ContactForm contactPromise={contactPromise} />
      </Suspense>
    </div>
  );
}
