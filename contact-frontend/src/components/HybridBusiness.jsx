import React from "react";
import { Zap, Users, TrendingUp } from "lucide-react";

const cards = [
  {
    id: 1,
    title: "Service Contracts",
    desc:
      "Long-term maintenance and support agreements ensuring consistent revenue and client relationships.",
    Icon: Zap,
  },
  {
    id: 2,
    title: "Manpower Deployment",
    desc:
      "Deploy skilled electricians on-demand with flexible engagement models tailored to client needs.",
    Icon: Users,
  },
  {
    id: 3,
    title: "Training Academy",
    desc:
      "Generate revenue through certification programs and skill development initiatives.",
    Icon: TrendingUp,
  },
];

export default function HybridBusiness() {
  return (
    <section id="hybrid" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Hybrid Business Model
          </h2>
          <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
            Multiple revenue streams driving sustainable growth and market stability
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map(({ id, title, desc, Icon }) => (
            <article
              key={id}
              className="
                relative bg-white border border-gray-100 rounded-2xl p-8 
                shadow-sm transition-all duration-300 transform
                hover:-translate-y-2 hover:shadow-lg
              "
            >
              <div className="flex items-start gap-6">

                {/* Icon box */}
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 grid place-items-center">
                    <Icon size={22} className="text-blue-600" />
                  </div>
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{desc}</p>
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
