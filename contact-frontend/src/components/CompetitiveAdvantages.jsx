import React from "react";
import { Award, Zap, Shield, Leaf } from "lucide-react";

const cards = [
  {
    id: 1,
    title: "Reliability & Professionalism",
    desc:
      "Certified, uniformed, and insured workforce ensuring trust and consistent quality.",
    Icon: Award,
  },
  {
    id: 2,
    title: "Tech-Enabled Platform",
    desc:
      "Real-time service management through mobile app and web portal for transparency.",
    Icon: Zap,
  },
  {
    id: 3,
    title: "Skill-First Approach",
    desc:
      "Rigorous training ensures consistent service quality and client satisfaction.",
    Icon: Shield,
  },
  {
    id: 4,
    title: "Green & Safety Compliance",
    desc:
      "Energy audits, safety certifications, and eco-friendly practices for sustainable operations.",
    Icon: Leaf,
  },
];

export default function CompetitiveAdvantages() {
  return (
    <section id="advantages" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Competitive Advantages
          </h2>
          <p className="text-gray-600 mt-4 text-lg">
            What Sets Harikon Apart in the Market
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map(({ id, title, desc, Icon }) => (
            <article
              key={id}
              className="
                bg-white border border-gray-100 rounded-3xl p-8 
                shadow-sm transition-all duration-300 transform
                hover:-translate-y-2 hover:shadow-lg
              "
            >
              <div className="flex items-start gap-6">

                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 grid place-items-center">
                    <Icon size={20} className="text-blue-600" />
                  </div>
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
