import { portfolioData } from "../data/portfolioData";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 md:py-20 border-b border-[#B8AD9B]/55 dark:border-[#36322A]"
    >
      <div className="container-fluid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
          <div className="lg:col-span-6">
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#7B5832] dark:text-[#C49B6C] mb-3">
              03 · Background
            </p>
            <h2 id="experience-heading" className="font-serif font-semibold text-[#25251F] dark:text-[#EFEAE0]">
              Experience &amp; Education
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm md:text-base text-[#5A574E] dark:text-[#ABA292]">
              Verified frontend software experience paired with postgraduate (MCA 2026) and undergraduate (BCA 2023) computer applications degrees.
            </p>
          </div>
        </div>

        <div className="border-t border-[#B8AD9B]/65 dark:border-[#36322A]">
          {portfolioData.experience.map((item) => {
            const isWork = item.type === "work";

            return (
              <div
                key={item.id}
                className="py-8 md:py-10 border-b border-[#B8AD9B]/65 dark:border-[#36322A] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                {/* Left Chronology Column */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="inline-block font-mono-meta text-[11px] uppercase tracking-[0.18em] px-2.5 py-0.5 bg-[#E8E0D0] dark:bg-[#26231D] text-[#555C43] dark:text-[#C49B6C] border border-[#B8AD9B]/55 dark:border-[#36322A]">
                    {isWork ? "Experience" : "Education"}
                  </span>
                  <p className="font-mono-meta text-sm font-medium text-[#25251F] dark:text-[#EFEAE0] pt-1">
                    {item.period}
                  </p>
                  <p className="text-sm text-[#5A574E] dark:text-[#ABA292]">
                    {item.location}
                  </p>
                </div>

                {/* Right Role & Details Column */}
                <div className="lg:col-span-8">
                  <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#25251F] dark:text-[#EFEAE0] mb-1">
                    {item.position}
                  </h3>
                  <p className="text-base font-medium text-[#555C43] dark:text-[#8B9474] mb-4">
                    {item.company}
                  </p>

                  <p className="text-sm md:text-base text-[#5A574E] dark:text-[#ABA292] leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {item.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex items-start gap-3 text-sm text-[#25251F] dark:text-[#EFEAE0]"
                      >
                        <span className="font-mono-meta text-xs text-[#7B5832] dark:text-[#C49B6C] mt-0.5">
                          —
                        </span>
                        <span className="leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  {item.skills && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono-meta text-[11px] px-2.5 py-1 bg-[#E8E0D0]/70 dark:bg-[#26231D] border border-[#B8AD9B]/55 dark:border-[#36322A] text-[#25251F] dark:text-[#EFEAE0]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
