import { content } from "@/data/content";
import { FadeIn } from "@/components/animations/FadeIn";

export function AIProducts() {
  return (
    <section id="ai-products" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="mb-14">
          <p className="text-xs text-[#635BFF] uppercase tracking-widest font-semibold mb-2">
            AI Products Built
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A2540]">
            I don&apos;t just manage. I build.
          </h2>
          <p className="text-sm text-[#425466] mt-3 max-w-xl leading-relaxed">
            Hands-on AI products shipped end-to-end using Claude Code, N8N, and
            Lovable — all with real users.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {content.aiProducts.map((product, i) => (
            <FadeIn key={product.name} delay={i * 0.1}>
              <div className="group relative bg-[#F6F9FC] rounded-2xl border border-[#E3E8EE] p-6 hover:border-[#635BFF]/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                {/* Background accent */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none">
                  <div className="w-full h-full rounded-full bg-[#635BFF] translate-x-8 -translate-y-8" />
                </div>

                {/* Stat */}
                <div className="mb-4 text-left">
                  <span className="block text-3xl font-extrabold text-[#635BFF] tracking-tight leading-none" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {product.stat}
                  </span>
                  <span className="block text-xs font-medium text-[#425466] mt-1.5">
                    {product.statLabel}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#0A2540] mb-2">
                  {product.link ? (
                    <a
                      href={product.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#635BFF] transition-colors inline-flex items-center gap-1.5"
                    >
                      {product.name}
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="opacity-50">
                        <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  ) : (
                    product.name
                  )}
                </h3>

                <p className="text-sm text-[#425466] leading-relaxed mb-5">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {product.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-white border border-[#E3E8EE] text-[#425466]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
