// MarketOpportunity.jsx
import React from "react";

/**
 * MarketOpportunity.jsx
 * - Requires Tailwind CSS v3+ in your project
 * - Copy-paste ready
 */

export default function MarketOpportunity() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Market Opportunity
          </h2>
          <p className="mt-3 text-sm md:text-base text-slate-500">
            Visakhapatnam: India's Strategic Industrial Hub with Unprecedented Growth Potential
          </p>
        </div>

        {/* Two-column: left features + right illustration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-10">
          {/* LEFT CARD */}
          <div
            className="group bg-white border border-slate-100 rounded-xl p-6 md:p-8 shadow-sm
                       transition-transform duration-300 ease-out
                       hover:-translate-y-2 hover:shadow-lg hover:border-sky-200"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-4">Market Gap &amp; Our Opportunity</h3>

            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sky-50 text-sky-600 grid place-items-center">
                  {/* bolt icon */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" fill="currentColor" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Acute Shortage of Skilled Workers</div>
                  <div className="text-sm text-slate-500 mt-1">
                    Critical deficit of certified, reliable electricians and technical staff in Vizag's industrial sector creating massive opportunities.
                  </div>
                </div>
              </li>

              <li className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 grid place-items-center">
                  {/* infrastructure icon */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M3 21h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M7 21V10l5-4 5 4v11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Infrastructure Boom</div>
                  <div className="text-sm text-slate-500 mt-1">
                    Smart City projects, port expansion, and industrial park development creating sustained demand for qualified electrical workforce.
                  </div>
                </div>
              </li>

              <li className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 grid place-items-center">
                  {/* shield icon */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M12 2l7 3v6c0 5-3.5 9-7 11-3.5-2-7-6-7-11V5l7-3z" fill="currentColor" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Our Competitive Edge</div>
                  <div className="text-sm text-slate-500 mt-1">
                    Harikon bridges this gap through scalable, skill-based workforce deployment, training programs, and quality assurance.
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* RIGHT CARD (illustration) */}
          <div
            className="group bg-sky-50 rounded-xl p-8 flex items-center justify-center
                       border border-transparent transition-all duration-300
                       hover:bg-sky-100 hover:shadow-lg hover:-translate-y-2 hover:border-sky-200"
            aria-hidden
          >
            <div className="w-full h-44 md:h-56 rounded-lg bg-gradient-to-b from-sky-50 to-sky-100 flex flex-col items-center justify-center">
              {/* factory icon large */}
              <svg width="72" height="72" viewBox="0 0 24 24" fill="none" className="text-sky-400" aria-hidden>
                <path d="M3 21h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M6 21V10l4-3 4 3v11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M14 14v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>

              <div className="text-slate-700 mt-4 text-sm text-center">
                Visakhapatnam Industrial Hub
                <div className="text-xs text-slate-500 mt-1">≈50,000+ Industrial Units</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom summary box */}
        <div
          className="bg-white border border-slate-100 rounded-xl p-6 md:p-8 shadow-sm transition-all duration-300 hover:shadow-lg"
        >
          <h4 className="text-lg font-semibold text-slate-900 mb-4">Strategic Opportunity Summary</h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SummaryCard
              number="1"
              title="Underserved Market"
              desc="Massive gap between demand for skilled electricians and supply in Visakhapatnam's industrial sector."
              accent="bg-blue-600"
            />

            <SummaryCard
              number="2"
              title="Sustainable Growth"
              desc="Long-term demand driven by industrial expansion, infrastructure development, and regulatory requirements."
              accent="bg-emerald-600"
            />

            <SummaryCard
              number="3"
              title="High-Margin Services"
              desc="Premium pricing for certified workforce and value-added services creating strong profitability."
              accent="bg-indigo-600"
            />
          </div>
        </div>
      </div>

      {/* extra inline styles for more visible hover brightness on numbers */}
      <style>{`
        .summary-card {
          transition: transform 220ms ease, box-shadow 220ms ease, background-color 220ms ease;
        }
        .summary-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(2,6,23,0.08);
        }
        .summary-number {
          transition: color 200ms ease, transform 200ms ease, text-shadow 200ms ease;
        }
        .summary-card:hover .summary-number {
          color: #ffffff;
          transform: scale(1.06);
          text-shadow: 0 8px 18px rgba(0,0,0,0.12);
        }
      `}</style>
    </section>
  );
}

/* ---------- SummaryCard component ---------- */
function SummaryCard({ number, title, desc, accent = "bg-blue-600" }) {
  return (
    <div className="summary-card bg-white border border-slate-100 rounded-lg p-4 md:p-5">
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${accent} text-white text-sm font-bold`}>
          <span className="summary-number">{number}</span>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-900">{title}</div>
          <div className="text-xs text-slate-500 mt-1">{desc}</div>
        </div>
      </div>
    </div>
  );
}
