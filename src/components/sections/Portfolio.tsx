"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "@/data/content";
import { FadeIn } from "@/components/animations/FadeIn";
import type { PortfolioItem } from "@/types";

function CaseStudyModal({
  item,
  onClose,
}: {
  item: PortfolioItem;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-[#E3E8EE] px-6 md:px-8 py-5 flex items-start justify-between gap-4 rounded-t-2xl z-10">
          <div>
            <p className="text-xs font-semibold text-[#635BFF] uppercase tracking-wider mb-1">
              {item.company}
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#0A2540]">
              {item.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 w-8 h-8 rounded-full bg-[#F6F9FC] border border-[#E3E8EE] flex items-center justify-center text-[#425466] hover:bg-[#E3E8EE] transition-colors"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 md:px-8 py-6 space-y-6">
          {/* Highlights */}
          <div className="flex flex-wrap gap-2">
            {item.highlights.map((h) => (
              <span
                key={h}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#635BFF]/8 text-[#635BFF] border border-[#635BFF]/15"
              >
                {h}
              </span>
            ))}
          </div>

          {/* Sections */}
          <div>
            <h4 className="text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-2">
              Context
            </h4>
            <div className="text-sm text-[#425466] leading-relaxed whitespace-pre-line">
              {item.detail.context}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-2">
              Problem
            </h4>
            <div className="text-sm text-[#425466] leading-relaxed whitespace-pre-line">
              {item.detail.problem}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-2">
              Approach
            </h4>
            <div className="text-sm text-[#425466] leading-relaxed whitespace-pre-line">
              {item.detail.approach}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#0A2540] uppercase tracking-wider mb-2">
              Impact
            </h4>
            <div className="text-sm text-[#425466] leading-relaxed whitespace-pre-line">
              {item.detail.impact}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  return (
    <>
      <section id="portfolio" className="bg-white py-24 border-b border-[#E3E8EE]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="mb-14">
            <p className="text-xs text-[#635BFF] uppercase tracking-widest font-semibold mb-2">
              Portfolio
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0A2540]">
              Case studies that show the work.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.portfolio.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <button
                  onClick={() => setActiveItem(item)}
                  className="group block w-full text-left bg-[#F6F9FC] rounded-2xl border border-[#E3E8EE] p-6 hover:border-[#635BFF]/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full"
                >
                  {/* Company */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#635BFF] uppercase tracking-wider">
                      {item.company}
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="text-[#425466] opacity-40 group-hover:opacity-100 group-hover:text-[#635BFF] transition-all"
                    >
                      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-[#0A2540] mb-2 group-hover:text-[#635BFF] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#425466] leading-relaxed mb-5">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-full text-xs font-medium bg-white border border-[#E3E8EE] text-[#0A2540]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Read more */}
                  <div className="mt-5 pt-4 border-t border-[#E3E8EE]">
                    <span className="text-xs font-semibold text-[#635BFF] group-hover:underline">
                      Read case study
                    </span>
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {activeItem && (
          <CaseStudyModal
            item={activeItem}
            onClose={() => setActiveItem(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
