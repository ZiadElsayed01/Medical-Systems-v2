import { Card } from "@/components/ui/card";
import { Contact } from "@/types";
import { Mail, MapPin, Phone, Printer } from "lucide-react";

interface ContactInfoProps {
  contactInfoPromise: Promise<Contact[]>;
}

export default async function ContactInfo({
  contactInfoPromise,
}: ContactInfoProps) {
  const contactInfo = await contactInfoPromise;
  const info = contactInfo[0];
  const rows = info
    ? [
        { Icon: Phone, label: "Phone", value: info.phone },
        { Icon: Printer, label: "Fax", value: info.fax },
        { Icon: Mail, label: "Email", value: info.email },
        { Icon: MapPin, label: "Address", value: info.address },
      ]
    : [];

  return (
    <div>
      <h2 className="text-2xl font-bold md:text-3xl">Contact Information</h2>
      <p className="mt-3 text-muted-foreground">
        Reach out to us through any of the following channels. Our team is ready
        to assist you with your medical equipment needs.
      </p>

      <div className="mt-6 space-y-4">
        {rows.map(({ Icon, label, value }) => (
          <Card key={label} className="flex-row items-start gap-4 p-5">
            <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent text-primary">
              <Icon className="size-6" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold">{label}</h3>
              <p className="break-words text-muted-foreground">{value}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
