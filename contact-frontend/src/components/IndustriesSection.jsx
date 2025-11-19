import React from "react";
import {
  Hammer,
  Building2,
  Users2,
  Hospital,
  School,
  Landmark,
} from "lucide-react";

import WhyChooseSection from "./WhyChooseSection";
import HybridBusiness from "./HybridBusiness";
import CompetitiveAdvantages from "./CompetitiveAdvantages";

const industries = [
  { id: 1, title: "Construction", Icon: Hammer },
  { id: 2, title: "Manufacturing", Icon: Building2 },
  { id: 3, title: "Commercial Buildings", Icon: Users2 },
  { id: 4, title: "Hospitals", Icon: Hospital },
  { id: 5, title: "Educational Institutions", Icon: School },
  { id: 6, title: "IT Parks & Malls", Icon: Landmark },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 md:pb-20 lg:px-16">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Industries We Serve
          </h2>
          <p className="text-gray-600 mt-4 text-lg">
            Trusted by leading organizations across diverse sectors
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {industries.map(({ id, title, Icon }) => (
            <div
              key={id}
              className="
                group
                border rounded-3xl p-10 flex flex-col items-center text-center 
                bg-white shadow-sm
                transition-all duration-300 ease-out
                hover:-translate-y-2
                hover:shadow-xl
                hover:border-blue-200
                hover:bg-blue-50/40
                cursor-pointer
              "
            >
              {/* Icon wrapper */}
              <div
                className="
                  bg-blue-100 p-4 rounded-xl mb-4 
                  transition-all duration-300 group-hover:bg-blue-200
                  group-hover:scale-110
                "
              >
                <Icon
                  size={32}
                  className="text-blue-600 group-hover:text-blue-700 transition"
                />
              </div>

              <h3
                className="
                  text-lg font-semibold text-gray-900
                  transition group-hover:text-blue-700
                "
              >
                {title}
              </h3>
            </div>
          ))}

        </div>
      </div>

      {/* Extra sections below */}
      <CompetitiveAdvantages />
      <WhyChooseSection />
      <HybridBusiness />
    </section>
  );
}
