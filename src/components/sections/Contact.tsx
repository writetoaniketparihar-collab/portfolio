"use client";

import { motion } from "framer-motion";
import { content } from "@/data/content";
import { FilmGrain } from "@/components/ui/FilmGrain";

export function Contact() {
  return (
    <section id="contact" className="bg-[#111111] py-28 relative overflow-hidden">
      {/* Film grain */}
      <FilmGrain />

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 800px 600px at 50% 100%, #635BFF18 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <p className="text-xs text-[#635BFF] uppercase tracking-widest font-semibold mb-4">
            Let&apos;s work together
          </p>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Got a product
            <br />
            <span className="text-[#635BFF]">that needs shipping?</span>
          </h2>
          <p className="text-base text-white/60 max-w-lg mx-auto mb-10 leading-relaxed">
            I help seed-stage founders and B2B SaaS companies build the right
            product through discovery, strategy, and hands-on execution.
            Berlin-based. Remote-friendly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`mailto:${content.email}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#635BFF] text-white text-sm font-semibold hover:bg-[#4f46e5] transition-all duration-200 shadow-xl shadow-[#635BFF]/30"
            >
              {content.email}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href={content.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white text-sm font-semibold border border-white/20 hover:bg-white/20 transition-all duration-200"
            >
              Connect on LinkedIn
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 pt-10 border-t border-white/10 flex flex-wrap justify-center gap-8 text-sm text-white/40"
        >
          <span>Berlin, Germany</span>
          <span>·</span>
          <span>German PR Resident</span>
          <span>·</span>
          <span>Remote-friendly</span>
          <span>·</span>
          <span>Immediate availability</span>
          <span>·</span>
          <span>€65–80/hr</span>
        </motion.div>
      </div>
    </section>
  );
}
