import React from "react";
import { Link } from "react-router-dom";
import { IDENTITY_SPLIT, PERSONAL_PROFILE } from "../data/portfolioContent";
import { ArrowRightIcon, ArrowUpRightIcon } from "../components/graphics/ArrowIcons";
import { PieChartGraphic } from "../components/graphics/PieChartGraphic";
import {
  SITE_BASE_URL,
  SITE_OG_IMAGE,
  useDocumentTitle,
} from "../hooks/useDocumentTitle";
import aboutProfileImg from "../assets/personal/about-profile-portrait.webp";

export const PortfolioPage: React.FC = () => {
  useDocumentTitle(
    `Portfolio Profile — Skills, Education & Resume | ${PERSONAL_PROFILE.name}`,
    `Profile of ${PERSONAL_PROFILE.name} — MCA graduate, Full-Stack Developer & Visual Designer skilled in React.js, TypeScript, Next.js, Python, FastAPI, Firebase, and Figma.`,
    {
      canonicalPath: "/portfolio",
      ogType: "profile",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: `${SITE_BASE_URL}/portfolio`,
        mainEntity: {
          "@type": "Person",
          name: PERSONAL_PROFILE.name,
          jobTitle: PERSONAL_PROFILE.headline,
          url: `${SITE_BASE_URL}/portfolio`,
          image: SITE_OG_IMAGE,
          alumniOf: PERSONAL_PROFILE.education.map((edu) => ({
            "@type": "CollegeOrUniversity",
            name: edu.institution,
          })),
          knowsAbout: PERSONAL_PROFILE.skillGroups.flatMap((g) => g.items),
          sameAs: [
            PERSONAL_PROFILE.github,
            PERSONAL_PROFILE.linkedin,
            PERSONAL_PROFILE.instagram,
          ],
        },
      },
    }
  );

  return (
    <>
      {/* Personal Intro & Portrait */}
      <section className="section-main nopad-b">
        <div className="row page-hero-grid align-bottom">
          <div style={{ paddingBottom: "6.4rem" }}>
            <span className="uppercase-eyebrow">{PERSONAL_PROFILE.headline}</span>
            <h1>portfolio.</h1>
            <p className="intro">
              I&apos;m {PERSONAL_PROFILE.name}, based in {PERSONAL_PROFILE.location}.
            </p>
            <p>{PERSONAL_PROFILE.summary}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.2rem" }}>
              <a
                href={PERSONAL_PROFILE.cvUrl}
                download="Digvijay_Vaghela_Full_Stack_Developer_Resume.pdf"
                className="btn"
              >
                Download Resume (PDF)
              </a>
              <a
                href={PERSONAL_PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-secondary"
              >
                <span>View Resume</span>
                <ArrowUpRightIcon size={15} />
              </a>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", alignSelf: "end" }}>
            <div className="portrait-studio-box">
              <img
                src={aboutProfileImg}
                width={760}
                height={760}
                loading="eager"
                decoding="async"
                alt={`${PERSONAL_PROFILE.name} editorial portrait`}
                style={{
                  width: "100%",
                  maxWidth: "38rem",
                  mixBlendMode: "multiply",
                  filter: "brightness(1.03) contrast(1.04)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dual Identity Split: Part Designer / Part Coder */}
      <section className="section-dark portfolio-split-section">
        <div className="row split-skills-grid">
          <div className="split-skills-col is-designer">
            <h2>Part designer</h2>
            <ul className="clean-list">
              {PERSONAL_PROFILE.partDesigner.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="split-skills-center">
            <PieChartGraphic />
          </div>

          <div className="split-skills-col is-coder">
            <h2>Part coder</h2>
            <ul className="clean-list">
              {PERSONAL_PROFILE.partCoder.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="row split-identity-note">{IDENTITY_SPLIT.note}</p>
      </section>

      {/* Education (Experience section temporarily hidden in UI while data stays preserved in portfolioContent.ts) */}
      <section className="section-light">
        <div className="row">
          <div style={{ maxWidth: "68rem", marginBottom: "4rem" }}>
            <span className="uppercase-eyebrow">Academic Background</span>
            <h2>Education</h2>
            <p style={{ marginBottom: 0, color: "var(--color-muted)" }}>
              Postgraduate and undergraduate computer applications degrees forming the
              engineering foundation behind my web applications and backend services.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2.4rem" }}>
            {PERSONAL_PROFILE.education.map((edu) => (
              <div key={edu.degree} className="timeline-card">
                <div>
                  <span className="role-badge">Education</span>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "1.6rem",
                      color: "var(--color-ink-strong)",
                    }}
                  >
                    {edu.period}
                  </div>
                  <div
                    style={{
                      fontSize: "1.5rem",
                      color: "var(--color-muted)",
                      marginTop: "0.4rem",
                    }}
                  >
                    {edu.location}
                  </div>
                </div>

                <div>
                  <h3 style={{ marginBottom: "0.4rem" }}>{edu.degree}</h3>
                  <div
                    style={{
                      fontSize: "1.6rem",
                      fontWeight: 600,
                      color: "var(--color-muted)",
                      marginBottom: "1.4rem",
                    }}
                  >
                    {edu.institution}
                  </div>
                  <p style={{ fontSize: "1.7rem", marginBottom: "1.6rem" }}>
                    {edu.description}
                  </p>
                  <div className="tech-chips">
                    {edu.tags.map((tag) => (
                      <span key={tag} className="tech-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical & Design Skills (Categorized, zero fake percentages) */}
      <section className="section-dark">
        <div className="row">
          <div className="header-center">
            <h2>Technical &amp; Design Skills</h2>
          </div>

          <div className="skills-grid-5">
            {PERSONAL_PROFILE.skillGroups.map((group) => (
              <div key={group.title} className="skill-group-card">
                <h3 style={{ marginBottom: "1.6rem" }}>{group.title}</h3>
                <div className="tech-chips" style={{ marginTop: 0 }}>
                  {group.items.map((skill) => (
                    <span key={skill} className="tech-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Story & Direct Track Links */}
      <section className="section-light">
        <div className="row page-hero-grid">
          <div>
            <h2>How I approach design &amp; code</h2>
            <p>{PERSONAL_PROFILE.introStory}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.2rem" }}>
              <Link to="/designer" className="btn btn-secondary">
                <span>Explore Designer</span>
                <ArrowRightIcon size={15} />
              </Link>
              <Link to="/developer" className="btn btn-secondary">
                <span>Explore Developer</span>
                <ArrowRightIcon size={15} />
              </Link>
              <Link to="/contact" className="btn">
                <span>Get in touch</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "12px",
              padding: "3.2rem",
            }}
          >
            <div className="uppercase-eyebrow">Availability</div>
            <h3 style={{ marginBottom: "1.2rem" }}>
              Full-Stack Developer Roles &amp; Freelance Builds
            </h3>
            <p style={{ marginBottom: "1.6rem", color: "var(--color-muted)" }}>
              Open to full-time Full-Stack Developer / Frontend Developer opportunities as
              well as selected product design and web application projects.
            </p>
            <div style={{ fontSize: "1.5rem", color: "var(--color-ink)" }}>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${PERSONAL_PROFILE.email}`}>{PERSONAL_PROFILE.email}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
