import { Rail } from "@/components/shared/rail";
import SectionHeader from "@/components/shared/section-header";
import { getContact } from "@/lib/contact-actions";

export default async function MapSection() {
  const contact = await getContact();
  const contactInfo = contact[0];

  const mapUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d6912.9307014567885!2d${contactInfo?.lan}!3d${contactInfo?.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2seg!4v1774316725460!5m2!1sen!2seg`;

  return (
    <Rail className="pb-12 md:pb-20">
      <SectionHeader
        title="Visit Our Headquarters"
        description="Come visit our state-of-the-art facility and experience our medical equipment firsthand"
      />

      <iframe
        src={mapUrl}
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[30rem] w-full rounded-xl"
        title="Medical Systems Headquarters Location"
      />
    </Rail>
  );
}
