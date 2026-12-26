import { links } from "@/constants/navigation-links";
import { getContact } from "@/lib/contact-actions";
import { CircleChevronRight, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default async function Footer() {
  const contact = await getContact();
  const contactInfo = contact[0];

  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-zinc-700/10" />

      <div className="relative max-w-7xl mx-auto px-4 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold bg-linear-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Medical Systems
              </h3>
              <p className="text-gray-400 mt-2 leading-relaxed">
                Advancing healthcare through innovative technology and
                compassionate care.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors duration-200 flex items-center group"
                  >
                    <CircleChevronRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-gray-400">{contactInfo?.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <p className="text-gray-400">{contactInfo?.email}</p>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <p className="text-gray-400">{contactInfo?.address}</p>
              </div>
            </div>
          </div>

          {/* Newsletter/CTA */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Get in Touch</h4>
            <p className="text-gray-400">
              Have questions? Our team is ready to help you find the perfect
              medical solutions.
            </p>
            <Link
              href="/contact"
              className="inline-flex rounded-md items-center justify-center space-x-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 transition-all duration-200 transform hover:scale-105"
            >
              <span>Contact Us</span>
              <CircleChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 p-4 border-t border-zinc-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center text-gray-400 text-sm">
              <span>
                © {new Date().getFullYear()} Medical Systems. All rights
                reserved.
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
