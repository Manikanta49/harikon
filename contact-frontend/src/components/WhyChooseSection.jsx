import React from "react";
import { CheckCircle } from "lucide-react";

export default function WhyChooseSection() {
  return (
    <section id="why" className="py-20 bg-[#f3f7fa]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* LEFT: Heading + bullet list */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">
              Why Choose Harikon
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl">
              What sets Harikon apart — our focus on people, technology and safety to
              deliver consistent, high-quality electrical workforce solutions.
            </p>

            <ul className="space-y-6">
              {[
                "Certified and uniformed technicians with verified credentials",
                "Tech-enabled job tracking app and portal for transparency",
                "Strong training pipeline ensuring skilled workforce availability",
                "Energy audits and green compliance initiatives",
                "Professional standards and safety compliance",
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="flex-shrink-0 mt-1">
                    <span className="inline-flex items-center justify-center bg-white rounded-full p-2 shadow-sm">
                      <CheckCircle size={22} className="text-blue-600" />
                    </span>
                  </span>
                  <span className="text-gray-700 text-[15px]">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: Performance Metrics Card */}
          <div className="order-1 lg:order-2">
            <div
              className="
                bg-white rounded-2xl border border-gray-100 p-8 shadow-sm
                transition-all duration-300 transform
                hover:-translate-y-2 hover:shadow-lg
              "
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Performance Metrics</h3>

              {/* Metric 1 */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Client Satisfaction</span>
                  <span className="text-sm font-semibold text-blue-600">95%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: "95%", background: "linear-gradient(90deg,#1e40af,#2563eb)" }}
                  />
                </div>
              </div>

              {/* Metric 2 */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">On-Time Delivery</span>
                  <span className="text-sm font-semibold text-teal-600">98%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: "98%", background: "linear-gradient(90deg,#0ea5a4,#06b6d4)" }}
                  />
                </div>
              </div>

              {/* Metric 3 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Safety Record</span>
                  <span className="text-sm font-semibold text-blue-600">100%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: "100%", background: "linear-gradient(90deg,#1e40af,#2563eb)" }}
                  />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
