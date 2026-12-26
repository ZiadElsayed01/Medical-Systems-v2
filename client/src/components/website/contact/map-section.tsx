import { getContact } from "@/lib/contact-actions";

export default async function MapSection() {
  const contact = await getContact();
  const contactInfo = contact[0];

  const mapUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d6912.9307014567885!2d${contactInfo?.lan}!3d${contactInfo?.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2seg!4v1774316725460!5m2!1sen!2seg`;

  return (
    <div className="pt-12 bg-white h-screen">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Visit Our{" "}
          <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Headquarters
          </span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
          Come visit our state-of-the-art facility and experience our medical
          equipment firsthand
        </p>

        <iframe
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-screen"
          title="Medical Systems Headquarters Location"
        />
      </div>
    </div>
  );
}
