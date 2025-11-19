import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "../assets/logo.png";  // <-- IMPORT REQUIRED


export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Logo + Description */}
          <div>
            <img
              src={logo}
              alt="Harikon Exponentials"
              className="h-14 mb-5"
            />
            <p className="text-gray-300 leading-relaxed text-sm">
              Delivering reliable industrial & commercial electrical workforce
              solutions across India with professionalism and expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#about" className="hover:text-white">About Us</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#industries" className="hover:text-white">Industries</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Expertise</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Electrical Contracting</li>
              <li>Industrial Workforce Supply</li>
              <li>Maintenance Services</li>
              <li>Technical Manpower Deployment</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1" />
                <span>
                  Harikon Exponentials Pvt. Ltd.<br />
                  Hyderabad, Telangana, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} />
                <span>contact@harikon.in</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-10 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Harikon Exponentials Pvt. Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
