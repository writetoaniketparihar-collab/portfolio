"use client";

import { useState, useEffect } from "react";
import { content } from "@/data/content";

const navLinks = [
  { label: "Work", href: "#experience" },
  { label: "Builds", href: "#ai-products" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E3E8EE] shadow-sm"
          : "bg-transparent"
      }`}
      style={{ top: "var(--banner-height, 0px)" }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className={`text-sm font-semibold tracking-tight transition-colors ${
            scrolled ? "text-[#0A2540]" : "text-white"
          }`}
        >
          {content.name}
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? "text-[#425466] hover:text-[#0A2540]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${content.email}`}
            className={`text-sm font-medium px-4 py-2 rounded-full border transition-all ${
              scrolled
                ? "border-[#635BFF] text-[#635BFF] hover:bg-[#635BFF] hover:text-white"
                : "border-white/40 text-white hover:bg-white/10"
            }`}
          >
            Get in touch
          </a>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 rounded-lg ${
            scrolled ? "text-[#0A2540]" : "text-white"
          }`}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={`block h-0.5 bg-current transition-transform ${mobileOpen ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`block h-0.5 bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-current transition-transform ${mobileOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#E3E8EE] px-6 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm font-medium text-[#425466] hover:text-[#0A2540] border-b border-[#E3E8EE] last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${content.email}`}
            className="block mt-3 text-sm font-medium text-center py-2.5 rounded-full bg-[#635BFF] text-white"
          >
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
