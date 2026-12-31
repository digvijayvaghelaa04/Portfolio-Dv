import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  DEV_PROJECTS,
  PERSONAL_PROFILE,
  type ProjectCategory,
} from "../data/portfolioContent";
import { SITE_BASE_URL, useDocumentTitle } from "../hooks/useDocumentTitle";
import { ArrowRightIcon, ArrowUpRightIcon } from "../components/graphics/ArrowIcons";

type CategoryFilter = "All" | ProjectCategory;

export const DeveloperPage: React.FC = () => {
  useDocumentTitle(
    `Developer — Full-Stack Web Applications | ${PERSONAL_PROFILE.name}`,
    `Production full-stack and frontend projects built by ${PERSONAL_PROFILE.name} using React.js, TypeScript, Next.js, Python, FastAPI, Firebase, and Razorpay.`,
    {
      canonicalPath: "/developer",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `Developer Projects | ${PERSONAL_PROFILE.name}`,
        url: `${SITE_BASE_URL}/developer`,
        author: {
          "@type": "Person",
          name: PERSONAL_PROFILE.name,
          url: `${SITE_BASE_URL}/`,
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: DEV_PROJECTS.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: project.liveLink,
            description: project.shortDescription,
          })),
        },
      },
    }
  );

  const [filter, setFilter] = useState<CategoryFilter>("All");

  const categories: CategoryFilter[] = [
    "All",
    "Web Applications",
    "E-commerce",
    "Social Platforms",
    "Business Websites",
    "Portfolio Websites",
  ];

  const visibleProjects =
    filter === "All"
      ? DEV_PROJECTS
      : DEV_PROJECTS.filter((project) => project.category === filter);

  return (
    <>
      <section className="section-main">
        <div className="row">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "2.4rem",
            }}
          >
            <div style={{ maxWidth: "66rem" }}>
              <span className="uppercase-eyebrow">
                Full-Stack Developer &middot; React &middot; TypeScript &middot; Python &middot; FastAPI
              </span>
              <h1>developer.</h1>
              <p className="intro" style={{ marginBottom: 0 }}>
                Production web applications, e-commerce storefronts, and multi-role
                platforms built with React, Next.js, TypeScript, Python/FastAPI, and
                Firebase.
              </p>
            </div>

            <Link to="/designer" className="btn btn-secondary">
              <span>Switch to Designer</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div
            className="filter-pills"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? DEV_PROJECTS.length
                  : DEV_PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`filter-pill ${filter === cat ? "is-active" : ""}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alternating Editorial Case-Study Showcases (No Normal Card Grid) */}
      <section className="section-dark">
        <div className="row">
          <div className="header-center">
            <h2>Selected Engineering Projects</h2>
          </div>

          <div className="dev-showcase-list">
            {visibleProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;

              return (
                <article
                  key={project.slug}
                  className={`dev-showcase-row ${isReversed ? "is-reversed" : ""}`}
                >
                  {/* Project Intro & Key Details */}
                  <div className="dev-showcase-content">
                    <span className="uppercase-eyebrow" style={{ marginBottom: "0.6rem" }}>
                      {project.category}
                    </span>

                    <h2 style={{ fontWeight: 700, fontSize: "3.4rem", marginBottom: "1.2rem" }}>
                      {project.title}
                    </h2>

                    <p style={{ fontSize: "1.75rem", color: "var(--color-muted)", marginBottom: "1.6rem" }}>
                      {project.shortDescription}
                    </p>

                    <ul className="clean-list" style={{ marginBottom: "1.8rem" }}>
                      {project.features.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          style={{
                            fontSize: "1.5rem",
                            lineHeight: 1.65,
                            color: "var(--color-muted)",
                            marginBottom: "0.4rem",
                          }}
                        >
                          &bull; {feat}
                        </li>
                      ))}
                    </ul>

                    <div className="tech-chips" style={{ marginBottom: "2.4rem" }}>
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "1.2rem",
                        alignItems: "center",
                      }}
                    >
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="btn"
                      >
                        <span>Live Project</span>
                        <ArrowUpRightIcon size={14} />
                      </a>
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="btn btn-secondary"
                        >
                          <span>GitHub</span>
                          <ArrowUpRightIcon size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Large Project Screenshot */}
                  <div
                    className="dev-showcase-media"
                    style={{
                      aspectRatio: project.imageAspect || "16 / 10",
                      backgroundColor: project.imageBg || "#f4f5f7",
                    }}
                  >
                    <img
                      src={project.image}
                      srcSet={project.imageSrcSet}
                      sizes="(max-width: 829px) 94vw, 560px"
                      width={project.imageWidth}
                      height={project.imageHeight}
                      alt={`${project.title} — ${project.category}`}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      style={{
                        objectFit: project.imageFit === "contain" ? "contain" : "cover",
                        objectPosition: project.imageFit === "contain" ? "center" : "top",
                      }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
