import { Rail } from "@/components/shared/rail";
import { Button } from "@/components/ui/button";
import { links } from "@/constants/navigation-links";
import { getContact } from "@/lib/contact-actions";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default async function Footer() {
  const contact = await getContact();
  const contactInfo = contact[0];
  const rows = [
    { Icon: Phone, value: contactInfo?.phone },
    { Icon: Mail, value: contactInfo?.email },
    { Icon: MapPin, value: contactInfo?.address },
  ];

  return (
    <footer className="bg-brand-deep text-white">
      <Rail className="grid gap-10 py-12 md:grid-cols-2 md:py-16 lg:grid-cols-4">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold">Medical Systems</h3>
          <p className="mt-3 leading-relaxed text-white/70">
            Advancing healthcare through innovative technology and
            compassionate care.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-3 text-white/70">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold">Contact Us</h4>
          <ul className="mt-4 space-y-3 text-white/70">
            {rows.map(({ Icon, value }, i) => (
              <li key={i} className="flex gap-3">
                <Icon className="mt-1 size-4 shrink-0 text-white" />
                <span>{value}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div>
          <h4 className="text-lg font-semibold">Get in Touch</h4>
          <p className="mt-4 text-white/70">
            Have questions? Our team is ready to help you find the perfect
            medical solutions.
          </p>
          <Button asChild size="lg" className="mt-4">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </Rail>
      <Rail>
        <p className="border-t border-white/15 py-6 text-center text-sm text-white/60">
          © {new Date().getFullYear()} Medical Systems. All rights reserved.
        </p>
      </Rail>
    </footer>
  );
}
