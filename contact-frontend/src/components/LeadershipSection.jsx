import React from "react";
import { Briefcase, Users, Award, Users2 } from "lucide-react";

const team = [
  {
    id: 1,
    name: "Manthina Hari Krishna",
    role: "Founder & Managing Director",
    exp: "16+ years Experience",
    icon: Briefcase,
    desc:
      "Engineering graduate with 16+ years in electrical services and industrial contracting. Former Electrical Engineer at thermal power plants and Administrator at GK Electrical & Rewinding Works. Expertise spans large-scale installations, technical project management, and workforce development.",
    tags: [
      "Electrical Installation & Commissioning",
      "Industrial Equipment Maintenance",
      "Workforce Training & Skill Development",
      "Strategic Partnerships",
    ],
    contact: "cmd@harikon.co.in | +91 9908810066",
    highlighted: false,
  },
  {
    id: 2,
    name: "Operations Head",
    role: "Operations Head",
    exp: "10+ years Experience",
    icon: Users,
    desc:
      "Strategic operations leadership overseeing manpower deployment, client delivery, project execution, and operational excellence across all service verticals.",
    tags: ["Manpower Deployment", "Client Relations", "Project Coordination", "Quality Assurance"],
    contact: null,
    highlighted: false,
  },
  {
    id: 3,
    name: "K Hemanth",
    role: "Training Lead",
    exp: "8+ years Experience",
    icon: Award,
    desc:
      "Leads the academy programs, certification initiatives, and continuous skill development for electrical professionals. Manages curriculum design and workforce training pipeline.",
    tags: ["Curriculum Development", "Certifications", "Skill Assessment", "Training Delivery"],
    contact: null,
    highlighted: false,
  },
  {
    id: 4,
    name: "K Bhargav",
    role: "Technology & Platform Lead",
    exp: "7+ years Experience",
    icon: Users2,
    desc:
      "Leads digital transformation initiatives, app development, web portal architecture, and digital infrastructure integration for Skill Grid platform.",
    tags: ["App Development", "Web Portal Architecture", "Digital Infrastructure", "Platform Integration"],
    contact: null,
    highlighted: true,
  },
];

export default function LeadershipSection() {
  return (
    <section id="leadership" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Leadership & Core Team
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Experienced professionals dedicated to driving Harikon's mission of excellence and innovation
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {team.map((member) => {
            const Icon = member.icon;
            return (
              <article
                key={member.id}
                className={`
                  relative bg-white border rounded-2xl p-6 md:p-8 shadow-sm
                  transition-all duration-300 transform
                  hover:-translate-y-2 hover:shadow-lg
                  ${member.highlighted
                    ? "border-blue-100 shadow-[0_10px_30px_rgba(59,130,246,0.08)]"
                    : "border-gray-100"
                  }
                `}
              >
                <div className="flex gap-4">
                  
                  {/* avatar / icon */}
                  <div className="flex-shrink-0">
                    <div
                      className={`h-12 w-12 md:h-14 md:w-14 rounded-full grid place-items-center ${
                        member.highlighted
                          ? "bg-gradient-to-tr from-blue-400 to-blue-500"
                          : "bg-blue-100"
                      }`}
                    >
                      <Icon 
                        size={20} 
                        className={member.highlighted ? "text-white" : "text-blue-600"} 
                      />
                    </div>
                  </div>

                  {/* main content */}
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                          {member.name}
                        </h3>
                        <p className="text-sm text-primary/80 font-medium mt-1">
                          {member.role}
                        </p>
                      </div>
                      <div className="text-xs text-gray-500 hidden md:block">
                        {member.exp}
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm md:text-[14px] mt-4">
                      {member.desc}
                    </p>

                    {/* tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {member.tags.map((t, i) => (
                        <span
                          key={i}
                          className="text-xs text-primary/900 bg-primary/5 px-3 py-1 rounded-full font-medium border border-primary/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* contact */}
                    {member.contact && (
                      <p className="text-xs text-gray-500 mt-4">{member.contact}</p>
                    )}
                  </div>
                </div>

                {/* smaller mobile experience */}
                <div className="mt-4 md:hidden text-xs text-gray-500">
                  {member.exp}
                </div>
              </article>
            );
          })}
        </div>

        {/* Headquarters strip */}
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 border border-gray-100 rounded-2xl p-6 md:p-8 text-center">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">
            Harikon Exponentials Headquarters
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
            <div>
              <p className="text-gray-500 text-xs font-medium">Address</p>
              <p className="mt-1">
                6-38-31/3, Street No. 12, L.V Nagar, Old Gajuwaka, Visakhapatnam - 530026
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-xs font-medium">Phone</p>
              <p className="mt-1">+91 9908810066</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs font-medium">Email</p>
              <p className="mt-1">info@harikon.in</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
