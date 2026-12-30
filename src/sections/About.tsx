import { FileText } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 md:py-20 bg-[#E8E0D0]/45 dark:bg-[#201E19]/70 border-b border-[#B8AD9B]/55 dark:border-[#36322A]"
    >
      <div className="container-fluid">
        <div className="mb-10">
          <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#7B5832] dark:text-[#C49B6C] mb-3">
            04 · Profile
          </p>
          <h2 id="about-heading" className="font-serif font-semibold text-[#25251F] dark:text-[#EFEAE0]">
            About Digvijay
          </h2>
        </div>

        {/* Studio Essay Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
          <div className="lg:col-span-4">
            <div className="editorial-sheet p-3 max-w-xs sm:max-w-sm w-full mx-auto lg:mx-0">
              <div className="aspect-[4/5] overflow-hidden bg-[#E8E0D0] dark:bg-[#26231D] border border-[#B8AD9B]/55 dark:border-[#36322A]">
                <img
                  src={portfolioData.personal.avatar}
                  srcSet={portfolioData.personal.avatarSrcSet}
                  sizes="(max-width: 640px) 294px, 358px"
                  alt={`${portfolioData.personal.name} — MCA 2026 graduate and React.js developer`}
                  width={760}
                  height={1013}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#5A574E] dark:text-[#ABA292] pt-3">
                {portfolioData.personal.name} · MCA &rsquo;26
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="editorial-sheet p-7 sm:p-9 space-y-5">
              <p className="text-base md:text-lg text-[#25251F] dark:text-[#EFEAE0] leading-relaxed">
                {portfolioData.about.bio}
              </p>
              <div className="h-px bg-[#B8AD9B]/55 dark:bg-[#36322A]" />
              <p className="text-sm md:text-base text-[#555C43] dark:text-[#C49B6C] font-medium leading-relaxed">
                {portfolioData.about.mission}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent("open-resume"))
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Preview Resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Practice Highlights — 2x2 Ruled Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#B8AD9B]/65 dark:border-[#36322A]">
          {portfolioData.about.highlights.map((item, idx) => (
            <div
              key={item.title}
              className={`py-7 px-2 sm:px-6 border-b border-[#B8AD9B]/65 dark:border-[#36322A] ${
                idx % 2 === 0
                  ? "md:border-r md:border-[#B8AD9B]/65 dark:md:border-[#36322A]"
                  : ""
              }`}
            >
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#7B5832] dark:text-[#C49B6C] block mb-2">
                0{idx + 1} · Focus
              </span>
              <h3 className="font-serif font-semibold text-2xl text-[#25251F] dark:text-[#EFEAE0] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#5A574E] dark:text-[#ABA292] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
