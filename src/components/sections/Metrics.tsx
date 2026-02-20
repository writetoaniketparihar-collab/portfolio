"use client";

import { content } from "@/data/content";
import { Counter } from "@/components/animations/Counter";
import { FadeIn } from "@/components/animations/FadeIn";

export function Metrics() {
  return (
    <section id="metrics" className="bg-white py-20 border-b border-[#E3E8EE]">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="mb-12">
          <p className="text-xs text-[#635BFF] uppercase tracking-widest font-semibold mb-2">
            By the numbers
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A2540]">
            10 years. Measurable impact.
          </h2>
        </FadeIn>

        {/* Bento grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E3E8EE]">
          {/* Row 1: Hero metric (45M+) spans 2 cols, then €2.5M */}
          <FadeIn delay={0} className="md:col-span-2">
            <div className="bg-white p-8 group hover:bg-[#F6F9FC] transition-colors h-full border-l-[3px] border-l-[#635BFF]">
              <div className="text-5xl md:text-6xl font-extrabold text-[#0A2540] tracking-tight mb-2">
                <Counter
                  value={content.metrics[0].value}
                  prefix={content.metrics[0].prefix}
                  suffix={content.metrics[0].suffix}
                  decimals={content.metrics[0].value % 1 !== 0 ? 1 : 0}
                />
              </div>
              <p className="text-sm font-semibold text-[#635BFF] mb-1">
                {content.metrics[0].label}
              </p>
              <p className="text-xs text-[#425466] leading-relaxed">
                {content.metrics[0].description}
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="bg-white p-8 group hover:bg-[#F6F9FC] transition-colors h-full">
              <div className="text-4xl md:text-5xl font-extrabold text-[#0A2540] tracking-tight mb-2">
                <Counter
                  value={content.metrics[1].value}
                  prefix={content.metrics[1].prefix}
                  suffix={content.metrics[1].suffix}
                  decimals={content.metrics[1].value % 1 !== 0 ? 1 : 0}
                />
              </div>
              <p className="text-sm font-semibold text-[#635BFF] mb-1">
                {content.metrics[1].label}
              </p>
              <p className="text-xs text-[#425466] leading-relaxed">
                {content.metrics[1].description}
              </p>
            </div>
          </FadeIn>

          {/* Row 2: $160K, 10+, 8+ */}
          {content.metrics.slice(2, 5).map((metric, i) => (
            <FadeIn key={metric.label} delay={(i + 2) * 0.08}>
              <div className="bg-white p-8 group hover:bg-[#F6F9FC] transition-colors h-full">
                <div className="text-4xl md:text-5xl font-extrabold text-[#0A2540] tracking-tight mb-2">
                  <Counter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    decimals={metric.value % 1 !== 0 ? 1 : 0}
                  />
                </div>
                <p className="text-sm font-semibold text-[#635BFF] mb-1">
                  {metric.label}
                </p>
                <p className="text-xs text-[#425466] leading-relaxed">
                  {metric.description}
                </p>
              </div>
            </FadeIn>
          ))}

          {/* Row 3: 150+ PMs full width, horizontal layout */}
          <FadeIn delay={0.4} className="md:col-span-3">
            <div className="bg-white px-8 py-5 group hover:bg-[#F6F9FC] transition-colors flex items-center gap-6">
              <div className="text-4xl md:text-5xl font-extrabold text-[#0A2540] tracking-tight shrink-0">
                <Counter
                  value={content.metrics[5].value}
                  prefix={content.metrics[5].prefix}
                  suffix={content.metrics[5].suffix}
                  decimals={content.metrics[5].value % 1 !== 0 ? 1 : 0}
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#635BFF] mb-0.5">
                  {content.metrics[5].label}
                </p>
                <p className="text-xs text-[#425466] leading-relaxed">
                  {content.metrics[5].description}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
