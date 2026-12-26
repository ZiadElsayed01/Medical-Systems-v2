import { Rail } from "@/components/shared/rail";
import SectionHeader from "@/components/shared/section-header";
import { Card } from "@/components/ui/card";
import { Award, Clock, Shield, Users } from "lucide-react";

const features = [
  {
    Icon: Shield,
    title: "Quality medical services anytime, everywhere",
    description:
      "Providing affordable and accessible radiology solutions through hardware and software technologies",
  },
  {
    Icon: Users,
    title: "Improving efficiency of doctor’s diagnosis",
    description:
      "Helping doctors diagnose diseases more efficiently using AI technology",
  },
  {
    Icon: Award,
    title: "Making impact on global healthcare",
    description:
      "Providing medical check-up solutions for people who are suffering from infectious diseases and cancers",
  },
  {
    Icon: Clock,
    title: "Cooperation with international partners",
    description:
      "Improving global healthcare through mass AI screening programs in partnership with organizations worldwide",
  },
];

export default function KeyFeatures() {
  return (
    <section className="bg-muted py-12 md:py-20">
      <Rail>
        <SectionHeader
          title="Why Choose Medical Systems"
          description="We combine cutting-edge technology with unwavering commitment to healthcare excellence"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {features.map(({ Icon, title, description }) => (
            <Card key={title} className="gap-3 p-6">
              <div className="flex items-center gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                  <Icon className="size-6" strokeWidth={1.75} />
                </div>
                <h3 className="text-xl font-semibold">{title}</h3>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </Rail>
    </section>
  );
}
