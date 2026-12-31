import React from "react";
import { Link } from "react-router-dom";
import { SplitHero } from "../components/hero/SplitHero";
import { ArrowRightIcon } from "../components/graphics/ArrowIcons";
import {
  DEV_PROJECTS,
  HOME_LOGO_SHOWCASE,
  PERSONAL_PROFILE,
} from "../data/portfolioContent";
import {
  SITE_BASE_URL,
  SITE_OG_IMAGE,
  useDocumentTitle,
} from "../hooks/useDocumentTitle";

export const HomePage: React.FC = () => {
  useDocumentTitle(
    `${PERSONAL_PROFILE.name} | Visual Designer & Full-Stack Developer`,
    `Portfolio of ${PERSONAL_PROFILE.name} — Visual Designer (/designer) and Full-Stack Developer (/developer) building React.js, TypeScript, Next.js, and Python/FastAPI applications.`,
    {
      canonicalPath: "/",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            url: `${SITE_BASE_URL}/`,
            name: `${PERSONAL_PROFILE.name} Portfolio`,
            inLanguage: "en",
          },
          {
            "@type": "Person",
            name: PERSONAL_PROFILE.name,
            jobTitle: PERSONAL_PROFILE.headline,
            url: `${SITE_BASE_URL}/`,
            image: SITE_OG_IMAGE,
            email: `mailto:${PERSONAL_PROFILE.email}`,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Anand",
              addressRegion: "Gujarat",
              addressCountry: "IN",
            },
            alumniOf: [
              { "@type": "CollegeOrUniversity", name: "ISTAR, CVM University" },
              { "@type": "CollegeOrUniversity", name: "Sardar Patel University" },
            ],
            sameAs: [
              PERSONAL_PROFILE.github,
              PERSONAL_PROFILE.linkedin,
              PERSONAL_PROFILE.instagram,
            ],
            knowsAbout: [
              "React.js",
              "TypeScript",
              "Next.js",
              "Python",
              "FastAPI",
              "Firebase",
              "UI/UX Design",
              "Brand Identity",
            ],
          },
        ],
      },
    }
  );

  const featuredDev =
    DEV_PROJECTS.find((item) => item.featuredOnHome) || DEV_PROJECTS[0];

  return (
    <>
      <h1 className="sr-only">
        {PERSONAL_PROFILE.name} — Visual Designer &amp; Full-Stack Developer
      </h1>
      <SplitHero />

      {/* Two Compact Featured Showcases */}
      <section className="section-dark home-compact-section" id="content-detail">
        <div className="row">
          <div className="header-center" style={{ marginBottom: "1.8rem" }}>
            <h2>Featured Showcases</h2>
          </div>

          <div className="home-dual-showcase">
            {/* Showcase 1 — Compact Logo Design -> /designer */}
            <Link
              to="/designer"
              className="home-showcase-card"
              aria-label={`${HOME_LOGO_SHOWCASE.title} — Open Designer showcase`}
            >
              <div className="home-showcase-media">
                <img
                  src={HOME_LOGO_SHOWCASE.image}
                  width={HOME_LOGO_SHOWCASE.width}
                  height={HOME_LOGO_SHOWCASE.height}
                  loading="eager"
                  decoding="async"
                  alt={HOME_LOGO_SHOWCASE.title}
                />
              </div>
              <div className="home-showcase-body">
                <span className="home-showcase-eyebrow">Logo Design &middot; Designer</span>
                <div className="home-showcase-title-row">
                  <h3 className="home-showcase-title">{HOME_LOGO_SHOWCASE.title}</h3>
                  <ArrowRightIcon size={14} />
                </div>
                <p className="home-showcase-desc">
                  Geometric monogram &amp; radial grid exploration
                </p>
              </div>
            </Link>

            {/* Showcase 2 — Compact Development Project -> /developer */}
            <Link
              to="/developer"
              className="home-showcase-card"
              aria-label={`${featuredDev.title} — Open Developer projects`}
            >
              <div
                className="home-showcase-media"
                style={featuredDev.imageBg ? { backgroundColor: featuredDev.imageBg } : undefined}
              >
                <img
                  src={featuredDev.image}
                  srcSet={featuredDev.imageSrcSet}
                  sizes="96px"
                  width={featuredDev.imageWidth}
                  height={featuredDev.imageHeight}
                  loading="eager"
                  decoding="async"
                  alt={`${featuredDev.title} — ${featuredDev.category}`}
                  style={{
                    objectFit: featuredDev.imageFit === "contain" ? "contain" : "cover",
                    objectPosition: featuredDev.imageFit === "contain" ? "center" : "top",
                  }}
                />
              </div>
              <div className="home-showcase-body">
                <span className="home-showcase-eyebrow">
                  {featuredDev.category} &middot; Developer
                </span>
                <div className="home-showcase-title-row">
                  <h3 className="home-showcase-title">{featuredDev.title}</h3>
                  <ArrowRightIcon size={14} />
                </div>
                <p className="home-showcase-desc">
                  Bilingual React &amp; FastAPI humanitarian platform
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
