import React from "react";

/**
 * HeroSection.responsive.jsx
 * - Fully responsive single-file React component using Tailwind CSS
 * - Copy-paste ready. Replace or keep inline <style> as needed.
 */

export default function HeroSection() {
  return (
    <section className="bg-white relative overflow-hidden">
      <style>{`
        @keyframes badge-bounce {
          0% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-3px) rotate(-6deg) scale(1.04); }
          100% { transform: translateY(0) rotate(0deg) scale(1); }
        }
        .badge-icon-hover:hover svg { animation: badge-bounce 600ms ease-in-out; }

        @keyframes gradient-slide {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes glow {
          0%, 100% { filter: brightness(1); text-shadow: none; }
          50% { filter: brightness(1.55); text-shadow: 0 10px 30px rgba(14,165,233,0.10); }
        }

        .workforce-gradient {
          background-image: linear-gradient(90deg, #3b82f6 0%, #06b6d4 45%, #14b8a6 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          background-size: 200% 100%;
          background-position: 0% 50%;
          display: inline-block;
          transition: transform 250ms ease, filter 250ms ease, text-shadow 250ms ease;
          will-change: transform, filter, background-position;
          animation: gradient-slide 3s linear infinite, glow 2.5s ease-in-out infinite;
        }

        .workforce-gradient-hoverable:hover,
        .group:hover .workforce-gradient-hoverable { transform: scale(1.08); filter: drop-shadow(0 12px 28px rgba(16,185,129,0.10)); }

        .stat-card { transition: transform 220ms ease, box-shadow 220ms ease, color 220ms ease; }
        .stat-card:hover { transform: translateY(-8px) scale(1.045); box-shadow: 0 18px 46px rgba(14,165,233,0.12); }
        .stat-number { transition: color 200ms ease, text-shadow 200ms ease; }
        .stat-card:hover .stat-number { color: #0ea5e9; text-shadow: 0 6px 20px rgba(14,165,233,0.14); }

        .icon-current { display: inline-block; vertical-align: middle; }
        .icon-current path, .icon-current circle, .icon-current rect { vector-effect: non-scaling-stroke; }

        /* small-screen accessibility: increase tap target on buttons when stacked */
        @media (max-width: 640px) {
          .mobile-full-btn { width: 100%; justify-content: center; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-10 lg:px-16 py-14 sm:py-18 lg:py-20">
        {/* Badge */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <span className="inline-flex items-center gap-2 text-sm bg-blue-50 text-blue-700 px-3.5 py-1.5 rounded-full shadow-sm border border-blue-100 badge-icon-hover">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="text-blue-600 icon-current" fill="currentColor">
              <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
            </svg>
            <span className="whitespace-nowrap">Powering Industry Excellence</span>
          </span>
        </div>

        {/* Headline */}
        <div className="text-center">
          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-slate-900 leading-tight">
            <span>Industrial &amp; Commercial</span>
            <br />

            {/* Responsive block: stack workforce words on xs/sm, inline on md+ */}
            <span className="inline-block mt-3 group">
              <span className="workforce-gradient workforce-gradient-hoverable block sm:inline-block text-3xl sm:text-3xl md:text-4xl leading-none">
                Electrical
              </span>

              <span className="workforce-gradient workforce-gradient-hoverable block sm:inline-block ml-0 sm:ml-2 text-3xl sm:text-3xl md:text-4xl leading-none">
                Workforce
              </span>
            </span>

            <span className="ml-0 sm:ml-2 block sm:inline-block text-3xl sm:text-3xl md:text-4xl">Solutions</span>
          </h1>

          {/* Subtext */}
          <p className="max-w-2xl mx-auto text-slate-500 mt-4 sm:mt-6 text-sm sm:text-base md:text-lg">
            Delivering reliability, professionalism, and scalable manpower for industries and businesses
          </p>
        </div>

        {/* Divider */}

        {/* Stats: responsive grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
          <div className="flex justify-center">
            <div className="stat-card cursor-default rounded-xl p-4 w-full max-w-md text-center">
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900">
                <span className="stat-number text-blue-600">100+</span>
              </div>
              <div className="mt-2 text-sm sm:text-base text-slate-500">Skilled Electricians</div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="stat-card cursor-default rounded-xl p-4 w-full max-w-md text-center">
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900">
                <span className="stat-number text-blue-600">20+</span>
              </div>
              <div className="mt-2 text-sm sm:text-base text-slate-500">Active Clients</div>
            </div>
          </div>
        </div>
      </div>

      {/* Radial background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(closest-side at 50% 40%, rgba(59,130,246,0.06), transparent 35%)" }}
      />
    </section>
  );
}
