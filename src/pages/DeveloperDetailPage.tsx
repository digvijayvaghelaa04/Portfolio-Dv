import React from "react";
import { Link, useParams } from "react-router-dom";
import { DEV_PROJECTS, PERSONAL_PROFILE } from "../data/portfolioContent";
import { SITE_BASE_URL, useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "../components/graphics/ArrowIcons";
import { NotFoundPage } from "./NotFoundPage";

export const DeveloperDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = DEV_PROJECTS.findIndex((item) => item.slug === slug);
  const project = index >= 0 ? DEV_PROJECTS[index] : undefined;

  useDocumentTitle(
    project
      ? `${project.title} — Case Study | ${PERSONAL_PROFILE.name}`
      : `Page Not Found | ${PERSONAL_PROFILE.name}`,
    project?.shortDescription,
    project
      ? {
          canonicalPath: `/developer/${project.slug}`,
          ogType: "article",
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            description: project.shortDescription,
            url: `${SITE_BASE_URL}/developer/${project.slug}`,
            sameAs: project.liveLink,
            keywords: project.technologies.join(", "),
            creator: {
              "@type": "Person",
              name: PERSONAL_PROFILE.name,
              url: `${SITE_BASE_URL}/`,
            },
          },
        }
      : {
          robots: "noindex, follow",
        }
  );

  if (!project) {
    return <NotFoundPage />;
  }

  const prevProject =
    DEV_PROJECTS[(index - 1 + DEV_PROJECTS.length) % DEV_PROJECTS.length];
  const nextProject = DEV_PROJECTS[(index + 1) % DEV_PROJECTS.length];
  const related = DEV_PROJECTS.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      {/* Desktop Edge Navigation */}
      <Link
        to={`/developer/${prevProject.slug}`}
        className="case-edge-nav is-prev is-back"
        aria-label={`Previous project: ${prevProject.title}`}
        title={prevProject.title}
      >
        <ChevronLeftIcon size={22} />
      </Link>
      <Link
        to={`/developer/${nextProject.slug}`}
        className="case-edge-nav is-next"
        aria-label={`Next project: ${nextProject.title}`}
        title={nextProject.title}
      >
        <ChevronRightIcon size={22} />
      </Link>

      {/* 1. Overview & Live / Repo Links */}
      <section className="section-main page-compact">
        <div className="row-narrow">
          <span className="role-badge">{project.roleType}</span>
          <span className="uppercase-eyebrow">{project.category}</span>
          <h1>{project.title}</h1>
          <p style={{ fontSize: "1.5rem", color: "var(--color-muted)", marginBottom: "2rem" }}>
            {project.dateNote}
          </p>
          <p className="intro">{project.overview}</p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1.2rem",
              alignItems: "center",
              marginBottom: "1.6rem",
            }}
          >
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer noopener"
              className="btn"
            >
              <span>Visit Live Website</span>
              <ArrowUpRightIcon size={15} />
            </a>

            {project.githubLink ? (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-secondary"
              >
                <span>View GitHub Repo</span>
                <ArrowUpRightIcon size={15} />
              </a>
            ) : (
              project.githubNote && (
                <span style={{ fontSize: "1.4rem", color: "var(--color-muted)" }}>
                  GitHub: {project.githubNote}
                </span>
              )
            )}
          </div>
        </div>

        {/* 9. Real Project Screenshot */}
        <div className="row" style={{ marginTop: "3.6rem" }}>
          <div
            style={{
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 6px 24px rgba(0,0,0,0.1)",
              backgroundColor: project.imageBg || "#f4f5f7",
              maxWidth: "90rem",
              margin: "0 auto",
            }}
          >
            <img
              src={project.image}
              srcSet={project.imageSrcSet}
              sizes="(max-width: 900px) 94vw, 900px"
              width={1280}
              height={800}
              loading="eager"
              decoding="async"
              alt={`${project.title} screenshot`}
              style={{
                width: "100%",
                aspectRatio: "16 / 10",
                objectFit: project.imageFit === "contain" ? "contain" : "cover",
                objectPosition: project.imageFit === "contain" ? "center" : "top",
              }}
            />
          </div>
        </div>
      </section>

      {/* 2 & 3. Problem Solved & Why Created */}
      <section className="section-dark">
        <div className="row-narrow">
          <div className="col-2-grid">
            <div>
              <h2>Problem solved</h2>
              <p style={{ marginBottom: 0 }}>{project.problem}</p>
            </div>
            <div>
              <h2>Why it was created</h2>
              <p style={{ marginBottom: 0 }}>{project.whyCreated}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4, 5, 6, 7, 8. Role, Approach, Features, Challenges, Technologies */}
      <section className="section-light">
        <div className="row-narrow">
          <div style={{ marginBottom: "4.4rem" }}>
            <h2>My role &amp; contribution</h2>
            <p style={{ marginBottom: 0 }}>{project.roleAndContribution}</p>
          </div>

          <div style={{ marginBottom: "4.4rem" }}>
            <h2>How I developed it</h2>
            <p style={{ marginBottom: 0 }}>{project.howDeveloped}</p>
          </div>

          <div style={{ marginBottom: "4.4rem" }}>
            <h2>Key features</h2>
            <ul className="clean-list">
              {project.features.map((feat) => (
                <li key={feat} style={{ lineHeight: 1.75, marginBottom: "0.6rem" }}>
                  &bull; {feat}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginBottom: "4.4rem" }}>
            <h2>Technical challenges &amp; solutions</h2>
            <ul className="clean-list">
              {project.challengesAndSolutions.map((item) => (
                <li key={item} style={{ lineHeight: 1.75, marginBottom: "0.8rem" }}>
                  &bull; {item}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginBottom: "4.4rem" }}>
            <h2>Technologies &amp; tools used</h2>
            <div className="tech-chips">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <hr className="content-divider" />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1.6rem",
            }}
          >
            <Link to={`/developer/${prevProject.slug}`} className="btn btn-secondary is-back">
              <ArrowLeftIcon size={15} />
              <span>{prevProject.title}</span>
            </Link>
            <Link to="/developer" className="btn btn-secondary">
              All projects
            </Link>
            <Link to={`/developer/${nextProject.slug}`} className="btn btn-secondary">
              <span>{nextProject.title}</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="section-dark">
        <div className="row">
          <div className="header-center">
            <h3>More development case studies</h3>
          </div>
          <ul className="thumbs-grid">
            {related.map((item) => (
              <li key={item.slug} className="thumb-card">
                <Link to={`/developer/${item.slug}`} className="thumb-card-link">
                  <div
                    className="thumb-image-wrap"
                    style={item.imageBg ? { backgroundColor: item.imageBg } : undefined}
                  >
                    <img
                      src={item.image}
                      srcSet={item.imageSrcSet}
                      sizes="(max-width: 629px) 92vw, (max-width: 829px) 46vw, 330px"
                      alt={`${item.title} — ${item.category}`}
                      loading="lazy"
                      style={{
                        objectFit: item.imageFit === "contain" ? "contain" : "cover",
                        objectPosition: item.imageFit === "contain" ? "center" : "top",
                      }}
                    />
                  </div>
                  <div className="thumb-meta">
                    <h4>{item.title}</h4>
                    <p>{item.category}</p>
                    <span className="thumb-arrow" aria-hidden="true">
                      <ChevronRightIcon size={18} />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
