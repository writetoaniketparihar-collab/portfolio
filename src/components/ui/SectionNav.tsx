"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Hero" },
  { id: "metrics", label: "Metrics" },
  { id: "experience", label: "Experience" },
  { id: "portfolio", label: "Portfolio" },
  { id: "ai-products", label: "AI Products" },
  { id: "skills", label: "Skills" },
  { id: "mentorship", label: "Mentorship" },
  { id: "contact", label: "Contact" },
];

export function SectionNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        { rootMargin: "-40% 0px -40% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-4">
      {/* Connecting line */}
      <div className="absolute top-0 bottom-0 w-px bg-white/10" />

      {sections.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => handleClick(id)}
          className="relative group"
          aria-label={`Scroll to ${label}`}
        >
          <div
            className={`w-2 h-2 rounded-full border transition-all duration-300 ${
              active === id
                ? "bg-[#635BFF] border-[#635BFF] scale-125"
                : "bg-transparent border-white/30 hover:border-white/60"
            }`}
          />
          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-white/50 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {label}
          </span>
        </button>
      ))}
    </nav>
  );
}
