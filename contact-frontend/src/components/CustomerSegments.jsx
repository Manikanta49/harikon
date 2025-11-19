import React from "react";
import { Hammer, Building2, ShoppingCart, Wrench } from "lucide-react";

const segments = [
  {
    id: 1,
    title: "Construction Companies",
    desc: "Timely, certified electricians for safe project delivery and compliance.",
    Icon: Hammer,
  },
  {
    id: 2,
    title: "Manufacturing & Processing",
    desc: "Continuous electrical maintenance and emergency support for industrial operations.",
    Icon: Building2,
  },
  {
    id: 3,
    title: "Commercial Buildings",
    desc: "Malls, hotels, IT parks, hospitals, and colleges with comprehensive AMC solutions.",
    Icon: ShoppingCart,
  },
  {
    id: 4,
    title: "OEM Brands",
    desc: "Reliable partners for warranty repairs, after-sales support, and technical services.",
    Icon: Wrench,
  },
];

export default function CustomerSegments() {
  return (
    <section id="segments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

        {/* HEADING */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Customer Segments We Serve
          </h2>
          <p className="text-gray-600 mt-4 text-lg">
            Tailored solutions for diverse industrial and commercial needs
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {segments.map(({ id, title, desc, Icon }) => (
            <div
              key={id}
              className="
                flex items-start gap-5 border rounded-3xl p-8 bg-white 
                shadow-sm transition-all duration-300 transform
                hover:-translate-y-2 hover:shadow-lg
              "
            >
              {/* ICON BOX */}
              <div className="bg-blue-100 p-4 rounded-xl flex items-center justify-center">
                <Icon size={32} className="text-blue-600" />
              </div>

              {/* TEXT */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
                <p className="text-gray-600 mt-2 text-[15px] leading-relaxed">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
