import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { Contact } from "@/types";

interface ContactInfoProps {
  contactInfoPromise: Promise<Contact[]>;
}

export default async function ContactInfo({
  contactInfoPromise,
}: ContactInfoProps) {
  const contactInfo = await contactInfoPromise;
  const info = contactInfo[0];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Contact Information
        </h2>
        <p className="text-gray-600 mb-8">
          Reach out to us through any of the following channels. Our team is
          ready to assist you with your medical equipment needs.
        </p>
      </div>

      {info && (
        <div className="space-y-6">
          <div className="bg-white rounded-md shadow-lg p-6 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 rounded-md p-3">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                <p className="text-gray-600">{info.phone}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-md shadow-lg p-6 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 rounded-md p-3">
                <Printer className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Fax</h3>
                <p className="text-gray-600">{info.fax}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-md shadow-lg p-6 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 rounded-md p-3">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                <p className="text-gray-600">{info.email}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-md shadow-lg p-6 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 rounded-md p-3">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                <p className="text-gray-600">{info.address}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
