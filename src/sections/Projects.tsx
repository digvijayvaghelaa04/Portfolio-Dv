import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";
import { portfolioData, type ProjectItem } from "../data/portfolioData";

function FeatureProjectRow({
  project,
  index,
  isInView,
  prefersReducedMotion,
}: {
  project: ProjectItem;
  index: number;
  isInView: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const reverse = index % 2 === 1;
  const num = `0${index + 1}`;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="py-10 md:py-12 border-t border-[#B8AD9B]/60 dark:border-[#36322A]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Clean Editorial Frame (no overlays covering image) */}
        <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
          <div data-cursor="project" className="group editorial-sheet p-2.5 sm:p-3">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8E0D0] dark:bg-[#26231D] border border-[#B8AD9B]/50 dark:border-[#36322A]">
              <img
                src={project.image}
                alt={`${project.title} — ${project.category} web application screenshot`}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Spec & Architecture Narrative */}
        <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#B8AD9B]/50 dark:border-[#36322A]">
            <span className="font-mono-meta text-xs uppercase tracking-[0.2em] text-[#A17C52] dark:text-[#C49B6C]">
              {num} · {project.roleType}
            </span>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#555C43] dark:text-[#8B9474]">
              Case Study
            </span>
          </div>

          <h3 className="font-serif font-semibold text-3xl sm:text-4xl text-[#25251F] dark:text-[#EFEAE0] mb-3">
            {project.title}
          </h3>

          <p className="text-[#5A574E] dark:text-[#ABA292] text-sm md:text-base leading-relaxed mb-5">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-meta text-[11px] px-2.5 py-1 bg-[#E8E0D0]/70 dark:bg-[#26231D] border border-[#B8AD9B]/55 dark:border-[#36322A] text-[#25251F] dark:text-[#EFEAE0]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mb-6">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              className="w-full py-2.5 px-4 border border-[#B8AD9B]/70 dark:border-[#36322A] bg-[#FAF7F0] dark:bg-[#211F1A] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] text-xs font-mono-meta uppercase tracking-[0.15em] text-[#25251F] dark:text-[#EFEAE0] transition-colors flex justify-between items-center"
            >
              <span>{isExpanded ? "Hide Case Study" : "View Case Study"}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {isExpanded && (
              <div className="mt-3 p-5 bg-[#E8E0D0]/55 dark:bg-[#211F1A] border border-[#B8AD9B]/60 dark:border-[#36322A] space-y-4">
                {project.problem && (
                  <div>
                    <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A17C52] dark:text-[#C49B6C] mb-1">
                      Problem
                    </p>
                    <p className="text-sm text-[#25251F] dark:text-[#EFEAE0] leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                )}
                {project.solution && (
                  <div className="pt-3 border-t border-[#B8AD9B]/50 dark:border-[#36322A]">
                    <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#555C43] dark:text-[#8B9474] mb-1">
                      Implemented Architecture
                    </p>
                    <p className="text-sm text-[#25251F] dark:text-[#EFEAE0] leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} live website (opens in a new tab)`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#25251F]/30 dark:border-[#EFEAE0]/30 text-[#25251F] dark:text-[#EFEAE0] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function IndexProjectCard({
  project,
  index,
  wide = false,
}: {
  project: ProjectItem;
  index: number;
  wide?: boolean;
}) {
  const num = `0${index + 1}`;

  if (wide) {
    return (
      <article className="md:col-span-2 pt-10 border-t border-[#B8AD9B]/60 dark:border-[#36322A]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center editorial-sheet p-5 sm:p-6">
          <div data-cursor="project" className="lg:col-span-6 group overflow-hidden border border-[#B8AD9B]/50 dark:border-[#36322A]">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8E0D0] dark:bg-[#26231D]">
              <img
                src={project.image}
                alt={`${project.title} — ${project.category} web application screenshot`}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#B8AD9B]/45 dark:border-[#36322A]">
              <span className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[#A17C52] dark:text-[#C49B6C]">
                {num} · {project.roleType}
              </span>
              <span className="font-mono-meta text-[11px] text-[#5A574E] dark:text-[#ABA292]">
                {project.category}
              </span>
            </div>

            <h3 className="font-serif font-semibold text-3xl text-[#25251F] dark:text-[#EFEAE0] mb-2.5">
              {project.title}
            </h3>

            <p className="text-sm text-[#5A574E] dark:text-[#ABA292] leading-relaxed mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-meta text-[11px] px-2.5 py-1 bg-[#E8E0D0]/70 dark:bg-[#26231D] border border-[#B8AD9B]/55 dark:border-[#36322A] text-[#25251F] dark:text-[#EFEAE0]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-auto">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} live website (opens in a new tab)`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#25251F]/30 dark:border-[#EFEAE0]/30 text-[#25251F] dark:text-[#EFEAE0] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group editorial-sheet p-4 sm:p-5 flex flex-col hover:border-[#555C43] dark:hover:border-[#C49B6C] transition-colors">
      <div
        data-cursor="project"
        className="aspect-[16/10] w-full overflow-hidden bg-[#E8E0D0] dark:bg-[#26231D] border border-[#B8AD9B]/50 dark:border-[#36322A] mb-5"
        style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.category} web application screenshot`}
          width={project.imageFit === "contain" ? 1600 : 1280}
          height={project.imageFit === "contain" ? 740 : 800}
          loading="lazy"
          decoding="async"
          className={`w-full h-full ${
            project.imageFit === "contain"
              ? "object-contain object-center"
              : "object-cover object-top"
          } transition-transform duration-500 group-hover:scale-[1.02]`}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#B8AD9B]/45 dark:border-[#36322A]">
        <span className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[#A17C52] dark:text-[#C49B6C]">
          {num} · {project.roleType}
        </span>
        <span className="font-mono-meta text-[11px] text-[#5A574E] dark:text-[#ABA292]">
          {project.category}
        </span>
      </div>

      <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#25251F] dark:text-[#EFEAE0] mb-2">
        {project.title}
      </h3>

      <p className="text-sm text-[#5A574E] dark:text-[#ABA292] leading-relaxed mb-5">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="font-mono-meta text-[11px] px-2 py-0.5 bg-[#E8E0D0]/70 dark:bg-[#26231D] border border-[#B8AD9B]/55 dark:border-[#36322A] text-[#25251F] dark:text-[#EFEAE0]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-auto pt-2">
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title} live website (opens in a new tab)`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#25251F]/30 dark:border-[#EFEAE0]/30 text-[#25251F] dark:text-[#EFEAE0] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Source Code</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const featuredProjects = portfolioData.projects.filter((p) => p.featured);
  const otherProjects = portfolioData.projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      ref={ref}
      className="py-16 md:py-20 border-b border-[#B8AD9B]/55 dark:border-[#36322A]"
    >
      <div className="container-fluid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 md:mb-10">
          <div className="lg:col-span-7">
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#A17C52] dark:text-[#C49B6C] mb-3">
              01 · Selected Work
            </p>
            <h2 id="projects-heading" className="font-serif font-semibold text-[#25251F] dark:text-[#EFEAE0]">
              Live Projects
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#5A574E] dark:text-[#ABA292] leading-relaxed">
              Seven production websites spanning independent full-stack builds, collaborative multi-shop
              platforms, e-commerce storefronts, and studio showcases.
            </p>
          </div>
        </div>

        {/* Featured Editorial Spreads (VATSUMI & The Social's) */}
        <div>
          {featuredProjects.map((project, index) => (
            <FeatureProjectRow
              key={project.id}
              project={project}
              index={index}
              isInView={isInView}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Projects 03 - 07 Monograph Index Grid */}
        <div className="pt-12 border-t border-[#B8AD9B]/60 dark:border-[#36322A] grid grid-cols-1 md:grid-cols-2 gap-8">
          {otherProjects.map((project, index) => (
            <IndexProjectCard
              key={project.id}
              project={project}
              index={index + featuredProjects.length}
              wide={index === otherProjects.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
