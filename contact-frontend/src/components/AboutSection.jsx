import React from "react";

/**
 * AboutSection.jsx
 * - Centered heading at top of the section for anchor navigation
 * - Tailwind CSS required
 */

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white py-8 sm:py-12 lg:py-16"
      // Tailwind's scroll margin ensures the section isn't hidden under sticky header.
      // adjust scroll-mt-20 if your header is taller/shorter
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* --- Top centered heading (this sits at top + centered) --- */}
        <div className="w-full text-center mb-8 scroll-mt-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
            About<span className="hidden sm:inline"><br /></span> 
          </h2>
        </div>

        {/* --- Content grid below heading --- */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">

          {/* LEFT MAIN (content)  — spans full width on mobile, 7 cols on lg */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">Harikon-Exponentials</h3>
            <p className="text-slate-500 max-w-2xl text-base sm:text-lg">
              Harikon Exponentials Private Limited aims to be a comprehensive service provider delivering
              electrical manpower, installation, and ongoing maintenance for industrial and commercial clients.
            </p>

            <p className="text-slate-500 max-w-2xl text-base sm:text-lg">
              By combining technical service excellence with workforce development, Harikon bridges operational gaps for enterprises,
              ensuring compliance, safety, and scalable teams.
            </p>

            {/* Feature grid — responsive columns */}
            <div role="list" className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-4">
              <Feature
                title="Expert Services"
                subtitle="Electrical installation & maintenance"
                icon={IconLightning}
                iconBg="bg-blue-50 text-blue-600"
                titleColor="text-slate-900"
              />

              <Feature
                title="Skilled Team"
                subtitle="100+ certified electricians"
                icon={IconPeople}
                iconBg="bg-sky-50 text-sky-600"
                titleColor="text-slate-900"
              />

              <Feature
                title="Certified"
                subtitle="Industry standards & audits"
                icon={IconRibbon}
                iconBg="bg-indigo-50 text-indigo-600"
                titleColor="text-slate-900"
              />

              <Feature
                title="Safety First"
                subtitle="Compliance assured"
                icon={IconShield}
                iconBg="bg-slate-50 text-slate-700"
                titleColor="text-slate-900"
              />
            </div>
          </div>

          {/* RIGHT CARD — stacks below content on small screens */}
          <aside className="lg:col-span-5">
            <div
              className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(14,165,233,0.04)]
                         hover:shadow-[0_14px_40px_rgba(14,165,233,0.08)] transition-all duration-300"
              aria-labelledby="pill-heading"
            >
              <h3 id="pill-heading" className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">
                Our Dual Pillars
              </h3>

              <div className="space-y-5">
                <Pill
                  title="Service Excellence"
                  desc="Reliable electrical installation, repair, and maintenance services for B2B clients."
                  icon={IconLightning}
                  iconBg="bg-sky-50 text-sky-600"
                  titleColor="text-slate-900"
                />

                <Pill
                  title="Workforce Development"
                  desc="Training and deploying certified electricians with safety-first processes and standard operating procedures."
                  icon={IconPeople}
                  iconBg="bg-emerald-50 text-emerald-600"
                  titleColor="text-slate-900"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ---------- FEATURE ---------- */
function Feature({ title, subtitle, icon: Icon, iconBg = "bg-slate-100 text-slate-700", titleColor = "text-slate-900" }) {
  return (
    <div role="listitem" className="flex items-start gap-4">
      <div
        className={`flex-none w-12 h-12 sm:w-14 sm:h-14 rounded-lg ${iconBg} grid place-items-center shadow-sm`}
        aria-hidden="true"
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>

      <div className="min-w-0">
        <div className={`text-sm sm:text-base font-semibold ${titleColor}`}>
          {title}
        </div>

        <div className="text-xs sm:text-sm text-slate-500 mt-1">{subtitle}</div>
      </div>
    </div>
  );
}

/* ---------- PILL ---------- */
function Pill({ title, desc, icon: Icon, iconBg = "bg-slate-50 text-slate-700", titleColor = "text-slate-900" }) {
  return (
    <div className="flex items-start gap-4">
      <div className={`flex-none w-11 h-11 sm:w-12 sm:h-12 rounded-md ${iconBg} grid place-items-center`}>
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>

      <div>
        <div className={`text-sm sm:text-base font-semibold ${titleColor}`}>{title}</div>
        <div className="text-sm text-slate-500 mt-1">{desc}</div>
      </div>
    </div>
  );
}

/* ---------- ICONS (kept simple & scalable) ---------- */
function IconLightning(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props} className={props.className}>
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
    </svg>
  );
}

function IconPeople(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props} className={props.className}>
      <path d="M16 11c1.657 0 3-1.567 3-3.5S17.657 4 16 4s-3 1.567-3 3.5S14.343 11 16 11zM8 11c1.657 0 3-1.567 3-3.5S9.657 4 8 4 5 5.567 5 7.5 6.343 11 8 11z" />
      <path d="M8 13c-2.67 0-8 1.337-8 4v2h8v-2c0-.667.333-1.333 1-2z" />
      <path d="M16 13c-.667 0-3.333 0-4 1-2 0-4 1.337-4 4v2h12v-2c0-2.663-5.33-4-4-4z" />
    </svg>
  );
}

function IconRibbon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props} className={props.className}>
      <path d="M12 2a4 4 0 110 8 4 4 0 010-8zm4 14l-4 4-4-4a6 6 0 018 0z" />
    </svg>
  );
}

function IconShield(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props} className={props.className}>
      <path d="M12 2l7 3v6c0 5-3.5 9-7 11-3.5-2-7-6-7-11V5l7-3z" />
    </svg>
  );
}
