"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { content } from "@/data/content";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { useRef, useState, useEffect, useCallback } from "react";

const companies = [
  { name: "Zalando" },
  { name: "Paytm" },
  { name: "Placker" },
  { name: "Creative Tinsel" },
];

function TypewriterLine({ text, delay }: { text: string; delay: number }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, 50);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(startTimeout);
  }, [text, delay]);

  return (
    <span>
      {displayed}
      {!done && <span className="animate-pulse">|</span>}
    </span>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);
  const [headlineLanded, setHeadlineLanded] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDesktop || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    [isDesktop]
  );

  // Trigger headline "land" effect after typewriter finishes
  useEffect(() => {
    // "Who ships." = 10 chars * 50ms + 500ms delay for line 3 start + 200ms buffer
    const timer = setTimeout(() => {
      setHeadlineLanded(true);
      // Reset scale after pulse
      setTimeout(() => setHeadlineLanded(false), 200);
    }, 500 + 0.2 * 1000 + 2 * 120 * 1000 / 1000 + 10 * 50 + 100);
    // Simplified: delay 0.5s for typewriter start + ~0.7s for lines 1-2 anim + 10*50ms type + buffer
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen bg-[#111111] flex flex-col overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{ willChange: isDesktop ? "background" : undefined }}
    >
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

      {/* Cursor-reactive glow (replaces static indigo glow) */}
      {isDesktop && mousePos.x > 0 && (
        <div
          className="absolute pointer-events-none z-[2]"
          style={{
            left: mousePos.x - 200,
            top: mousePos.y - 200,
            width: 400,
            height: 400,
            background: "radial-gradient(circle, rgba(99,91,255,0.15) 0%, transparent 70%)",
            willChange: "left, top",
          }}
        />
      )}

      {/* Fallback static glow for mobile / initial state */}
      {(!isDesktop || mousePos.x === 0) && (
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle at 70% 30%, #635BFF 0%, transparent 65%)",
          }}
        />
      )}

      {/* Teal glow bottom-left */}
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 30% 70%, #00D4AA 0%, transparent 65%)",
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col justify-center flex-1 max-w-6xl mx-auto px-6 pb-16 w-full"
        style={{ paddingTop: "calc(96px + var(--banner-height, 0px))" }}
      >
        <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-center">

          {/* Left: text */}
          <div>
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2 mb-10"
            >
              <span className="w-2 h-2 rounded-full bg-[#00D4AA] animate-pulse" />
              <span className="text-sm text-white/60 font-medium">
                Berlin, Germany · Available now
              </span>
            </motion.div>

            {/* Headline with typewriter on line 3 */}
            <div
              className="mb-8 transition-transform duration-200"
              style={{
                transform: headlineLanded ? "scale(1.02)" : "scale(1)",
              }}
            >
              {content.heroHeadline.map((line, i) => {
                // Lines 1-2: slide in as before
                if (i < 2) {
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.2 + i * 0.12,
                        ease: [0.21, 0.47, 0.32, 0.98],
                      }}
                    >
                      <h1
                        className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight"
                        style={{ color: "white" }}
                      >
                        {line}
                      </h1>
                    </motion.div>
                  );
                }

                // Line 3: typewriter effect
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                  >
                    <h1
                      className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight"
                      style={{ color: "#635BFF" }}
                    >
                      <TypewriterLine text={line} delay={0.7} />
                    </h1>
                  </motion.div>
                );
              })}
            </div>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-base md:text-lg text-white/60 max-w-xl leading-relaxed mb-10"
            >
              {content.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="flex flex-wrap gap-3 mb-14"
            >
              <a
                href={content.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#635BFF] text-white text-sm font-semibold hover:bg-[#4f46e5] transition-all duration-200 shadow-lg shadow-[#635BFF]/30"
              >
                LinkedIn
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href={`mailto:${content.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white text-sm font-semibold border border-white/20 hover:bg-white/20 transition-all duration-200"
              >
                {content.email}
              </a>
            </motion.div>

            {/* Company strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <p className="text-xs text-white/30 uppercase tracking-widest font-medium mb-4">
                Previously at
              </p>
              <div className="flex flex-wrap gap-3">
                {companies.map((co) => (
                  <span
                    key={co.name}
                    className="px-4 py-2 rounded-full text-sm font-medium border border-white/15 text-white/60 bg-white/5"
                  >
                    {co.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: photo with mask reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Glow behind photo */}
              <div
                className="absolute inset-0 rounded-3xl opacity-40 blur-2xl scale-95"
                style={{
                  background: "radial-gradient(circle, #635BFF 0%, transparent 70%)",
                }}
              />
              <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
                {/* Mask reveal animation */}
                <motion.div
                  initial={{ clipPath: "inset(0 0 0 0)" }}
                  animate={{ clipPath: "inset(0 0 0 100%)" }}
                  transition={{ duration: 0.8, delay: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute inset-0 z-20 rounded-3xl bg-[#635BFF]"
                />

                <Image
                  src="/aniket.jpg"
                  alt="Aniket Parihar"
                  width={380}
                  height={460}
                  className="object-cover w-full"
                  style={{ objectPosition: "center top" }}
                  priority
                />

                {/* Subtle brand tint overlay */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{ mixBlendMode: "color", background: "#635BFF", opacity: 0.08 }}
                />

                {/* Subtle gradient overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none z-10"
                  style={{
                    background: "linear-gradient(to top, #111111 0%, transparent 100%)",
                  }}
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="relative z-10 flex justify-center pb-10"
      >
        <div className="flex flex-col items-center gap-1">
          <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
