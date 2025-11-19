import React from "react";
import { Plug, Wrench, Users, BookOpen } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Electrical Installation & Maintenance",
    desc:
      "Complete installation, repair and preventive maintenance for industrial & commercial facilities with compliance certifications.",
    Icon: Plug,
    titleColor: "text-emerald-600",
  },
  {
    id: 2,
    title: "Annual Maintenance Contracts (AMC)",
    desc:
      "Comprehensive AMC programs ensuring your electrical systems run smoothly with scheduled preventive maintenance and emergency support.",
    Icon: Wrench,
    titleColor: "text-emerald-600",
  },
  {
    id: 3,
    title: "Manpower-as-a-Service",
    desc:
      "Deploy certified, skilled electricians on-demand. Flexible engagement models for short-term projects or long-term staffing requirements.",
    Icon: Users,
    titleColor: "text-indigo-600",
  },
  {
    id: 4,
    title: "Training & Certification",
    desc:
      "Structured training programs and certifications to build a reliable, safety-first workforce ready for industrial deployment.",
    Icon: BookOpen,
    titleColor: "text-sky-600",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-transparent via-blue-50/20 to-transparent"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive electrical solutions tailored to your business needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s) => (
            <article
              key={s.id}
              className="
                group bg-white/80 backdrop-blur-sm 
                border border-gray-200 rounded-2xl p-6 
                shadow-sm
                hover:shadow-xl hover:-translate-y-2 
                transition-all duration-300 cursor-pointer
              "
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-4 mb-4">
                <div className="
                  flex h-14 w-14 items-center justify-center 
                  rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 
                  group-hover:from-blue-200 group-hover:to-blue-50 
                  transition-all duration-300
                ">
                  <s.Icon 
                    size={28} 
                    className={`text-blue-600 group-hover:text-blue-700 transition-transform duration-300 group-hover:scale-110`} 
                  />
                </div>

                {/* Apply dynamic titleColor */}
                <h3 
                  id={`service-${s.id}-title`}
                  className={`text-lg font-semibold transition-all duration-300 ${s.titleColor}`}
                >
                  {s.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {s.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
