import React, { useState } from "react";

/* ---------- Icon Wrapper + Inline SVGs (free to reuse) ---------- */
const IconWrapper = ({ children }) => (
  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
    {children}
  </div>
);

const MapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2C8.686 2 6 4.686 6 8c0 5.25 6 12 6 12s6-6.75 6-12c0-3.314-2.686-6-6-6z" stroke="#1E3A8A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="8" r="2" fill="#1E40AF"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.09 4.18 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.72c.12.9.42 1.77.9 2.58a2 2 0 0 1-.45 2.11L9 10a16 16 0 0 0 6 6l1.6-1.6a2 2 0 0 1 2.11-.45c.82.48 1.7.78 2.58.9A2 2 0 0 1 22 16.92z" stroke="#1E3A8A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 8.5v7A2.5 2.5 0 0 0 5.5 18h13A2.5 2.5 0 0 0 21 15.5v-7" stroke="#1E3A8A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 8l-9 6-9-6" stroke="#1E3A8A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ---------- ContactForm Component (Fixed — no shaking) ---------- */
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setSent(false);

    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      setForm({ name: "", email: "", service: "", message: "" });
      setSent(true);
    } catch (err) {
      console.error(err);
      alert("Send failed. Check console for details or try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

        {/* LEFT — contact details */}
        <div className="order-1 lg:order-1">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Get In Touch</h2>
          <p className="text-slate-600 max-w-xl mb-6">
            Ready to partner with Harikon Exponentials? Reach out today to discuss your electrical workforce needs.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-3 rounded-lg transition-all duration-200 hover:bg-blue-50/40">
              <IconWrapper><MapIcon /></IconWrapper>
              <div className="min-w-0">
                <div className="font-semibold text-slate-800">Address</div>
                <div className="text-sm text-slate-500">6-38-31/3, Street No. 12, L.V Nagar, Old Gajuwaka, Visakhapatnam - 530026</div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-3 rounded-lg transition-all duration-200 hover:bg-blue-50/40">
              <IconWrapper><PhoneIcon /></IconWrapper>
              <div className="min-w-0">
                <div className="font-semibold text-slate-800">Phone</div>
                <div className="text-sm text-slate-500">+91 9908810066</div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-3 rounded-lg transition-all duration-200 hover:bg-blue-50/40">
              <IconWrapper><MailIcon /></IconWrapper>
              <div className="min-w-0">
                <div className="font-semibold text-slate-800">Email</div>
                <div className="text-sm text-slate-500">info@harikon.in</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — form card (fixed) */}
        <div className="order-2 lg:order-2">
          <form
            onSubmit={handleSubmit}
            className="
              bg-white border rounded-2xl p-6 sm:p-8 shadow-sm
              transition-shadow duration-300 transform-gpu will-change-transform
              focus-within:shadow-md
            "
            aria-label="Contact form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <div className="text-sm font-medium mb-2">Full Name</div>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-4 py-3 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="Your name"
                  required
                />
              </label>

              <label className="block">
                <div className="text-sm font-medium mb-2">Email Address</div>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  className="w-full rounded-lg border px-4 py-3 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="your@email.com"
                  required
                />
              </label>
            </div>

            <label className="block mt-4">
              <div className="text-sm font-medium mb-2">Service Type</div>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full rounded-lg border px-4 py-3 text-sm focus:outline-none"
              >
                <option value="">Select a service...</option>
                <option>Electrical Staffing</option>
                <option>Electrical Installation Services</option>
                <option>Electrical Repair & Maintenance</option>
                <option>Residential Electrical Services</option>
                <option>Commercial Electrical Services</option>
                <option>Industrial Electrical Services</option>
                <option>Electrical Training & Skill Development</option>
                <option>Workforce Supply / Manpower Support</option>
                <option>AMC – Annual Maintenance Contract</option>
                <option>Solar Installation Services</option>
                <option>Emergency Electrical Services</option>
                <option>Annual Maintenance Contracts (AMC)</option>
                <option>Manpower-as-a-Service</option>
                <option>Training &amp; Certification</option>
              </select>
            </label>

            <label className="block mt-4">
              <div className="text-sm font-medium mb-2">Message</div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                className="w-full rounded-lg border px-4 py-3 text-sm placeholder-slate-400 focus:outline-none"
                placeholder="Tell us about your needs..."
                required
              />
            </label>

            <div className="mt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg shadow transition-transform duration-200 transform-gpu will-change-transform hover:scale-105 disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message ➜"}
              </button>

              {sent && (
                <p
                  className="mt-3 text-sm text-green-600"
                  role="status"
                  aria-live="polite"
                >
                  Message sent — we will contact you soon.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
