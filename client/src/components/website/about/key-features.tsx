import { Award, Clock, Shield, Users } from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Shield className="w-8 h-8 text-blue-600" />,
    title: "Quality medical services anytime, everywhere",
    description:
      "Providing affordable and accessible radiology solutions through hardware and software technologies",
  },
  {
    icon: <Users className="w-8 h-8 text-blue-600" />,
    title: "Improving efficiency of doctor’s diagnosis",
    description:
      "Helping doctors diagnose diseases more efficiently using AI technology",
  },
  {
    icon: <Award className="w-8 h-8 text-blue-600" />,
    title: "Making impact on global healthcare",
    description:
      "Providing medical check-up solutions for people who are suffering from infectious diseases and cancers",
  },
  {
    icon: <Clock className="w-8 h-8 text-blue-600" />,
    title: "Cooperation with international partners",
    description:
      "Improving global healthcare through mass AI screening programs in partnership with organizations worldwide",
  },
];

export default function KeyFeatures() {
  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center h-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose{" "}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Medical Systems
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We combine cutting-edge technology with unwavering commitment to
            healthcare excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-md shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-blue-50 rounded-md p-3">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
