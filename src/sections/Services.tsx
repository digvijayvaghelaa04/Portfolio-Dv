import { ArrowRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 md:py-20 border-b border-[#B8AD9B]/55 dark:border-[#36322A]"
    >
      <div className="container-fluid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-9">
          <div className="lg:col-span-7">
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#A17C52] dark:text-[#C49B6C] mb-3">
              05 · Secondary Freelance Availability
            </p>
            <h2 id="services-heading" className="font-serif font-semibold text-[#25251F] dark:text-[#EFEAE0]">
              Freelance &amp; Client Capabilities
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#5A574E] dark:text-[#ABA292]">
              Alongside full-time engineering roles, I selectively partner with businesses and teams on web builds.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#B8AD9B]/65 dark:border-[#36322A] mb-9">
          {portfolioData.services.map((service, index) => (
            <div
              key={service.id}
              className={`py-6 md:py-7 px-2 sm:px-6 border-b border-[#B8AD9B]/65 dark:border-[#36322A] ${
                index % 2 === 0
                  ? "md:border-r md:border-[#B8AD9B]/65 dark:md:border-[#36322A]"
                  : ""
              }`}
            >
              <span className="font-mono-meta text-xs text-[#A17C52] dark:text-[#C49B6C] block mb-2.5">
                0{index + 1}
              </span>
              <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#25251F] dark:text-[#EFEAE0] mb-3">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-[#5A574E] dark:text-[#ABA292] leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div>
          <button
            type="button"
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
