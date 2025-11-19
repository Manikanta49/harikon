import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef(null);
  const hamburgerRef = useRef(null);
  const panelRef = useRef(null);

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#industries", label: "Industries" },
    { href: "#leadership", label: "Leadership" },
    { href: "#contact", label: "Contact" },
  ];

  /* ESC close + Focus trap */
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);

      if (e.key === "Tab" && open && panelRef.current) {
        const items = panelRef.current.querySelectorAll(
          'a, button, [tabindex]:not([tabindex="-1"])'
        );
        if (!items.length) return;

        const first = items[0];
        const last = items[items.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      setTimeout(() => closeBtnRef.current?.focus(), 100);
    } else {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      hamburgerRef.current?.focus();
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Flex container */}
        <div className="flex items-center h-16 md:h-20">

          {/* LEFT → LOGO */}
          <a href="/" className="flex items-center">
            <img src={logo} alt="Logo" className="h-8 md:h-10" />
          </a>

          {/* CENTER → NAV LINKS for DESKTOP */}
          <nav className="hidden md:flex flex-1 justify-center items-center gap-8">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-slate-700 hover:text-slate-900 transition"
              >
                {n.label}
              </a>
            ))}
          </nav>

          {/* RIGHT → HAMBURGER (mobile only) */}
          <button
            ref={hamburgerRef}
            onClick={() => setOpen(true)}
            className="md:hidden ml-auto p-2 rounded-md text-slate-700 hover:bg-slate-100"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[60] md:hidden pointer-events-none`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/30 transition-opacity duration-200 ${
            open ? "opacity-100 pointer-events-auto" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />

        {/* Panel */}
        <div
          ref={panelRef}
          className={`relative mx-4 mt-4 transition-transform duration-300 ${
            open
              ? "translate-y-0 opacity-100 pointer-events-auto"
              : "-translate-y-full opacity-0 pointer-events-none"
          }`}
          style={{ transitionTimingFunction: "cubic-bezier(.2,.9,.2,1)" }}
        >
          <div className="bg-white rounded-b-xl shadow-xl">

            {/* Top bar inside menu */}
            <div className="flex items-center justify-between px-4 py-4 border-b">
              <img src={logo} alt="Logo" className="h-8" />

              <button
                ref={closeBtnRef}
                onClick={() => setOpen(false)}
                className="p-2 rounded-md hover:bg-slate-100"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M6 6l12 12M6 18L18 6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <nav className="px-6 py-6 space-y-3">
              {navItems.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block text-lg text-slate-800 py-3 rounded-md hover:bg-slate-50"
                >
                  {n.label}
                </a>
              ))}
            </nav>

          </div>
        </div>
      </div>
    </header>
  );
}
