import { Button } from "@/components/ui/button";
import { Mail, ExternalLink } from "lucide-react";

interface FallbackEmailProps {
  formData: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
  };
}

export default function FallbackEmail({ formData }: FallbackEmailProps) {
  const createMailtoLink = () => {
    const subject = encodeURIComponent(`Contact Form: ${formData.subject}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone || "Not provided"}\n\n` +
        `Message:\n${formData.message}`,
    );

    return `mailto:ziadelsayed046@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-md p-6 text-center">
      <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Email Service Unavailable
      </h3>
      <p className="text-gray-600 mb-4">
        Our email service is temporarily unavailable. You can send your message
        directly using your email client.
      </p>
      <Button asChild className="bg-blue-600 hover:bg-blue-700">
        <a
          href={createMailtoLink()}
          className="flex items-center space-x-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open Email Client</span>
        </a>
      </Button>
    </div>
  );
}
