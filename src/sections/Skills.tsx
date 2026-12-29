import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useState } from "react";
import { portfolioData } from "../data/portfolioData";

type SkillTab = "frontend" | "backend" | "database" | "tools";

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<SkillTab>("frontend");

  const tabs: { id: SkillTab; num: string; label: string }[] = [
    { id: "frontend", num: "01", label: "Frontend" },
    { id: "backend", num: "02", label: "Backend" },
    { id: "database", num: "03", label: "Database & Storage" },
    { id: "tools", num: "04", label: "Tools" },
  ];

  const activeSkills = portfolioData.skills[activeTab];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 md:py-20 bg-[#E8E0D0]/45 dark:bg-[#201E19]/70 border-b border-[#B8AD9B]/55 dark:border-[#36322A]"
    >
      <div className="container-fluid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-9">
          <div className="lg:col-span-6">
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#A17C52] dark:text-[#C49B6C] mb-3">
              02 · Stack &amp; Tooling
            </p>
            <h2 id="skills-heading" className="font-serif font-semibold text-[#25251F] dark:text-[#EFEAE0]">
              Technical Capabilities
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm md:text-base text-[#5A574E] dark:text-[#ABA292]">
              Core languages, frameworks, and tools used across shipped full-stack and frontend projects.
            </p>
          </div>
        </div>

        {/* Clean Ruled Horizontal Tab Bar */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="flex flex-wrap gap-6 sm:gap-10 border-b border-[#B8AD9B]/65 dark:border-[#36322A] mb-10"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3.5 text-sm sm:text-base font-medium transition-colors border-b-2 -mb-px flex items-baseline gap-2 ${
                  isSelected
                    ? "border-[#555C43] dark:border-[#C49B6C] text-[#25251F] dark:text-[#EFEAE0]"
                    : "border-transparent text-[#5A574E] dark:text-[#ABA292] hover:text-[#25251F] dark:hover:text-[#EFEAE0]"
                }`}
              >
                <span className="font-mono-meta text-[11px] text-[#A17C52] dark:text-[#C49B6C]">
                  {tab.num}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Ruled Two-Column Architectural Matrix */}
        <div className="min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 border-t border-[#B8AD9B]/60 dark:border-[#36322A]"
            >
              {activeSkills.map((skill, idx) => (
                <div
                  key={skill.name}
                  className={`py-6 px-2 sm:px-5 border-b border-[#B8AD9B]/60 dark:border-[#36322A] ${
                    idx % 2 === 0
                      ? "md:border-r md:border-[#B8AD9B]/60 dark:md:border-[#36322A]"
                      : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-1.5">
                    <h3 className="font-serif font-semibold text-2xl text-[#25251F] dark:text-[#EFEAE0]">
                      {skill.name}
                    </h3>
                    <span className="font-mono-meta text-[11px] text-[#555C43] dark:text-[#8B9474]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-sm text-[#5A574E] dark:text-[#ABA292] leading-relaxed">
                    {skill.detail}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
