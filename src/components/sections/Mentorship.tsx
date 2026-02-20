import { content } from "@/data/content";
import { FadeIn } from "@/components/animations/FadeIn";

export function Mentorship() {
  return (
    <section id="mentorship" className="bg-white py-24 border-t border-[#E3E8EE]">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="mb-14">
          <p className="text-xs text-[#635BFF] uppercase tracking-widest font-semibold mb-2">
            Beyond product
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A2540]">
            Giving back to the PM community.
          </h2>
          <p className="text-sm text-[#425466] mt-3 max-w-xl leading-relaxed">
            When not shipping products, I mentor aspiring PMs, review resumes,
            and build tools the PM community actually uses.
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {content.mentorship.map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.08}>
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-[#F6F9FC] rounded-2xl border border-[#E3E8EE] p-6 text-center hover:border-[#635BFF]/30 hover:shadow-sm transition-all duration-200"
                >
                  <div className="text-3xl font-extrabold text-[#635BFF] mb-2">
                    {item.stat}
                  </div>
                  <p className="text-xs text-[#425466] leading-relaxed inline-flex items-center gap-1">
                    {item.label}
                    <svg width="10" height="10" viewBox="0 0 14 14" fill="none" className="opacity-40">
                      <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </p>
                </a>
              ) : (
                <div className="bg-[#F6F9FC] rounded-2xl border border-[#E3E8EE] p-6 text-center hover:border-[#635BFF]/30 hover:shadow-sm transition-all duration-200">
                  <div className="text-3xl font-extrabold text-[#635BFF] mb-2">
                    {item.stat}
                  </div>
                  <p className="text-xs text-[#425466] leading-relaxed">
                    {item.label}
                  </p>
                </div>
              )}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
