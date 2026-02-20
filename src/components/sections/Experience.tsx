"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { content } from "@/data/content";
import { FadeIn } from "@/components/animations/FadeIn";

const typeColors: Record<string, { bg: string; text: string; dot: string }> = {
  fractional: {
    bg: "bg-[#635BFF]/10",
    text: "text-[#635BFF]",
    dot: "#635BFF",
  },
  enterprise: {
    bg: "bg-[#0A2540]/8",
    text: "text-[#0A2540]",
    dot: "#0A2540",
  },
  founder: {
    bg: "bg-[#00D4AA]/10",
    text: "text-[#009e7e]",
    dot: "#00D4AA",
  },
};

const typeLabels: Record<string, string> = {
  fractional: "Fractional",
  enterprise: "Enterprise",
  founder: "Founder",
};

// Mobile: vertical card layout (original)
function MobileExperienceCard({
  item,
  index,
}: {
  item: (typeof content.experience)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(index === 0);
  const colors = typeColors[item.type];

  return (
    <FadeIn delay={index * 0.1}>
      <div className="relative pl-8 pb-12 last:pb-0">
        <div
          className="absolute left-0 top-2 bottom-0 w-px"
          style={{ background: "#E3E8EE" }}
        />
        <div
          className="absolute left-0 top-2 w-2 h-2 rounded-full -translate-x-[3px] border-2 border-white"
          style={{ background: colors.dot }}
        />
        <div className="bg-white rounded-2xl border border-[#E3E8EE] overflow-hidden hover:border-[#635BFF]/30 hover:shadow-md transition-all duration-200">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full text-left p-6 focus:outline-none"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}
                  >
                    {typeLabels[item.type]}
                  </span>
                  <span className="text-xs text-[#425466]">{item.period}</span>
                </div>
                <h3 className="text-base font-bold text-[#0A2540]">
                  {item.role}
                </h3>
                <p className="text-sm text-[#635BFF] font-medium mt-0.5">
                  {item.company}{" "}
                  <span className="text-[#425466] font-normal">
                    · {item.location}
                  </span>
                </p>
              </div>
              <div
                className={`text-[#425466] transition-transform duration-200 mt-1 ${
                  expanded ? "rotate-180" : ""
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <p className="text-sm text-[#425466] mt-2 italic">{item.description}</p>
          </button>
          {expanded && (
            <div className="px-6 pb-6 border-t border-[#E3E8EE] pt-4">
              <ul className="space-y-3">
                {item.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#635BFF] shrink-0" />
                    <p className="text-sm text-[#425466] leading-relaxed">
                      {bullet}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

// Desktop: horizontal scroll card
function DesktopExperienceCard({
  item,
}: {
  item: (typeof content.experience)[0];
}) {
  const colors = typeColors[item.type];

  return (
    <div className="w-[75vw] max-w-[700px] shrink-0 snap-center">
      <div className="bg-white rounded-2xl border border-[#E3E8EE] p-8 h-full hover:border-[#635BFF]/30 hover:shadow-lg transition-all duration-300">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}
          >
            {typeLabels[item.type]}
          </span>
          <span className="text-sm text-[#425466]">{item.period}</span>
        </div>

        <h3 className="text-2xl font-bold text-[#0A2540] mb-1">
          {item.company}
        </h3>
        <p className="text-base text-[#635BFF] font-semibold mb-1">
          {item.role}
        </p>
        <p className="text-sm text-[#425466] mb-2">{item.location}</p>

        <p className="text-sm text-[#425466] italic mb-6 border-l-2 border-[#E3E8EE] pl-4">
          {item.description}
        </p>

        <ul className="space-y-3">
          {item.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#635BFF] shrink-0" />
              <p className="text-sm text-[#425466] leading-relaxed">
                {bullet}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function HorizontalScrollExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const totalCards = content.experience.length;
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(totalCards - 1) * 78}%`]
  );

  return (
    <div
      ref={containerRef}
      style={{ height: `${totalCards * 100}vh` }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Section header */}
        <div className="max-w-6xl mx-auto px-6 w-full mb-8">
          <p className="text-xs text-[#635BFF] uppercase tracking-widest font-semibold mb-2">
            Experience
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A2540]">
            Where I&apos;ve shipped.
          </h2>
        </div>

        {/* Horizontal track */}
        <div className="relative px-6">
          <motion.div
            className="flex gap-8 items-center"
            style={{ x }}
          >
            {/* Left spacer */}
            <div className="shrink-0 w-[calc((100vw-700px)/2)]" />

            {content.experience.map((item) => (
              <DesktopExperienceCard key={item.company} item={item} />
            ))}

            {/* Right spacer */}
            <div className="shrink-0 w-[calc((100vw-700px)/2)]" />
          </motion.div>
        </div>

        {/* Scroll progress indicator */}
        <div className="max-w-6xl mx-auto px-6 w-full mt-8">
          <div className="h-0.5 bg-[#E3E8EE] rounded-full overflow-hidden max-w-xs">
            <motion.div
              className="h-full bg-[#635BFF] rounded-full origin-left"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (isDesktop) {
    return (
      <section id="experience" className="bg-[#F6F9FC]">
        <HorizontalScrollExperience />
      </section>
    );
  }

  // Mobile: original vertical layout
  return (
    <section id="experience" className="bg-[#F6F9FC] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="mb-14">
          <p className="text-xs text-[#635BFF] uppercase tracking-widest font-semibold mb-2">
            Experience
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A2540]">
            Where I&apos;ve shipped.
          </h2>
        </FadeIn>

        <div className="max-w-3xl">
          {content.experience.map((item, i) => (
            <MobileExperienceCard key={item.company} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
