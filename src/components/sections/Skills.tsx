"use client";

import { content } from "@/data/content";
import { FadeIn } from "@/components/animations/FadeIn";
import { MagneticPill } from "@/components/animations/MagneticPill";

export function Skills() {
  return (
    <section id="skills" className="bg-[#F6F9FC] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="mb-14">
          <p className="text-xs text-[#635BFF] uppercase tracking-widest font-semibold mb-2">
            Skills
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A2540]">
            The full stack of product.
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.skills.map((category, i) => (
            <FadeIn key={category.category} delay={i * 0.08}>
              <div className="bg-white rounded-2xl border border-[#E3E8EE] p-6 h-full hover:border-[#635BFF]/30 hover:shadow-sm transition-all duration-200">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[#635BFF] text-lg">{category.icon}</span>
                  <h3 className="text-sm font-bold text-[#0A2540] uppercase tracking-wide">
                    {category.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <MagneticPill key={skill}>
                      <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#F6F9FC] border border-[#E3E8EE] text-[#425466] hover:bg-[#635BFF]/8 hover:border-[#635BFF]/30 hover:text-[#635BFF] transition-colors cursor-default inline-block">
                        {skill}
                      </span>
                    </MagneticPill>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.5} className="mt-10">
          <div className="bg-white rounded-2xl border border-[#E3E8EE] p-6">
            <h3 className="text-sm font-bold text-[#0A2540] uppercase tracking-wide mb-4">
              Education
            </h3>
            <div className="space-y-4">
              {content.education.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#0A2540]">{edu.degree}</p>
                    <p className="text-xs text-[#425466] mt-0.5">{edu.school}</p>
                    {edu.note && (
                      <p className="text-xs text-[#635BFF] mt-0.5">{edu.note}</p>
                    )}
                  </div>
                  <span className="text-xs font-medium text-[#425466] shrink-0">{edu.years}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
