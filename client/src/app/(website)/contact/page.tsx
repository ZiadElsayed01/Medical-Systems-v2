import { Cup } from "@/components/shared/cup";
import { Rail } from "@/components/shared/rail";
import ContactForm from "@/components/website/contact/contact-form";
import ContactInfo from "@/components/website/contact/contact-info";
import MapSection from "@/components/website/contact/map-section";
import ContactSkeleton from "@/components/website/contact/skeletons/contact-skeleton";
import { getContact } from "@/lib/contact-actions";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default async function Contact() {
  const contactInfoPromise = getContact();

  return (
    <div className="min-h-screen">
      <div className="bg-muted">
        <Rail className="flex flex-col items-center gap-3 py-12 text-center md:py-16">
          <h1 className="text-4xl font-bold md:text-5xl">Get in Touch</h1>
          <Cup />
          <p className="max-w-2xl text-lg text-muted-foreground">
            We&apos;re here to help you find the perfect medical equipment
            solutions for your healthcare facility.
          </p>
        </Rail>
      </div>

      <Suspense fallback={<ContactSkeleton />}>
        <Rail className="grid gap-6 py-12 md:py-20 lg:grid-cols-2">
          <ContactInfo contactInfoPromise={contactInfoPromise} />

          <ContactForm />
        </Rail>

        <MapSection />
      </Suspense>
    </div>
  );
}
