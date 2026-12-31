import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  DESIGN_WORKS,
  PERSONAL_PROFILE,
  type DesignDiscipline,
  type DesignWorkItem,
} from "../data/portfolioContent";
import { SITE_BASE_URL, useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "../components/graphics/ArrowIcons";

type FilterOption = "All" | DesignDiscipline;

export const DesignerPage: React.FC = () => {
  useDocumentTitle(
    `Designer — Visual Portfolio | ${PERSONAL_PROFILE.name}`,
    `Visual portfolio of ${PERSONAL_PROFILE.name} featuring brand marks, graphic posters, social media creatives, Figma UI boards, and live product direction.`,
    {
      canonicalPath: "/designer",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `Designer — Visual Portfolio | ${PERSONAL_PROFILE.name}`,
        description: `Visual portfolio of ${PERSONAL_PROFILE.name} featuring logos, posters, social media creatives, and UI/UX direction.`,
        url: `${SITE_BASE_URL}/designer`,
        creator: {
          "@type": "Person",
          name: PERSONAL_PROFILE.name,
          url: `${SITE_BASE_URL}/`,
        },
      },
    }
  );

  const featuredSlides = DESIGN_WORKS.filter((w) => w.featuredOnShowcase);
  const [slideIdx, setSlideIdx] = useState(0);
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selectedItem, setSelectedItem] = useState<DesignWorkItem | null>(null);

  const filterTabs: { id: FilterOption; label: string }[] = [
    { id: "All", label: `All (${DESIGN_WORKS.length})` },
    { id: "Logo & Brand", label: "Logo & Brand" },
    { id: "Graphic Posters", label: "Graphic Posters" },
    { id: "Social Creatives", label: "Social Creatives" },
    { id: "Figma & UI/UX", label: "Figma & UI/UX" },
  ];

  const visibleWorks =
    filter === "All"
      ? DESIGN_WORKS
      : DESIGN_WORKS.filter((item) => item.discipline === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      } else if (selectedItem && visibleWorks.length > 1) {
        const currentIdx = visibleWorks.findIndex((item) => item.id === selectedItem.id);
        if (currentIdx === -1) return;
        if (e.key === "ArrowRight") {
          setSelectedItem(visibleWorks[(currentIdx + 1) % visibleWorks.length]);
        } else if (e.key === "ArrowLeft") {
          setSelectedItem(
            visibleWorks[(currentIdx - 1 + visibleWorks.length) % visibleWorks.length]
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem, visibleWorks]);

  const currentSlide = featuredSlides[slideIdx] || DESIGN_WORKS[0];

  // Split into 3 independent vertical stacks for Studio97-style varied-ratio masonry
  const columns: DesignWorkItem[][] = [[], [], []];
  visibleWorks.forEach((item, i) => {
    columns[i % 3].push(item);
  });

  const renderDesignCard = (item: DesignWorkItem) => (
    <button
      key={item.id}
      type="button"
      className="designer-card"
      onClick={() => setSelectedItem(item)}
      aria-label={`Inspect visual details for ${item.title}`}
    >
      <div
        className="designer-card-media"
        style={{
          aspectRatio: item.aspectRatio,
          backgroundColor: item.imageBg || "#ededed",
        }}
      >
        <img
          src={item.image}
          srcSet={item.imageSrcSet}
          sizes="(max-width: 767px) 46vw, 320px"
          width={item.width}
          height={item.height}
          alt={`${item.title} — ${item.category}`}
          loading="lazy"
          decoding="async"
          style={{
            objectFit: item.imageFit === "contain" ? "contain" : "cover",
            objectPosition: item.imageFit === "contain" ? "center" : "top",
          }}
        />
      </div>

      <div className="designer-card-caption">
        <h3>{item.title}</h3>
        <p style={{ marginBottom: "0.2rem" }}>{item.category}</p>
        <p style={{ fontSize: "1.3rem", color: "#8c8c8c", marginBottom: 0 }}>
          {item.shortLine}
        </p>
      </div>
    </button>
  );

  return (
    <>
      {/* Editorial Intro + Featured Visual Showcase */}
      <section className="section-main">
        <div className="row">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "2.4rem",
              marginBottom: "3.6rem",
            }}
          >
            <div style={{ maxWidth: "64rem" }}>
              <span className="uppercase-eyebrow">
                Visual Designer &middot; Logos &middot; Posters &middot; UI/UX
              </span>
              <h1>designer.</h1>
              <p className="intro" style={{ marginBottom: 0 }}>
                A visual-first showcase of brand marks, posters, social media creatives,
                Figma boards, and shipped product interfaces.
              </p>
            </div>

            <Link to="/developer" className="btn btn-secondary">
              <span>Switch to Developer</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          {/* Featured Editorial Showcase Carousel (Studio97-Inspired) */}
          <div
            className="designer-featured-frame"
            tabIndex={0}
            aria-label="Featured design showcase carousel — use Left and Right arrow keys to browse"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                setSlideIdx((prev) => (prev + 1) % featuredSlides.length);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                setSlideIdx(
                  (prev) => (prev - 1 + featuredSlides.length) % featuredSlides.length
                );
              }
            }}
          >
            <div
              className="designer-featured-media"
              style={{
                backgroundColor: currentSlide.imageBg || "#141414",
              }}
            >
              <img
                src={currentSlide.image}
                width={currentSlide.width}
                height={currentSlide.height}
                loading="eager"
                decoding="async"
                alt={currentSlide.title}
                style={{
                  objectFit: currentSlide.imageFit === "contain" ? "contain" : "cover",
                  objectPosition: currentSlide.imageFit === "contain" ? "center" : "top",
                }}
              />
            </div>
            <div className="designer-featured-scrim" />

            <div className="designer-featured-overlay">
              <div style={{ maxWidth: "56rem" }}>
                <span
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: "#e2b74b",
                    display: "block",
                    marginBottom: "0.8rem",
                  }}
                >
                  {currentSlide.category}
                </span>
                <h2
                  style={{
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "clamp(2.4rem, 4vw, 4rem)",
                    marginBottom: "0.8rem",
                  }}
                >
                  {currentSlide.title}
                </h2>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    fontSize: "1.6rem",
                    marginBottom: 0,
                  }}
                >
                  {currentSlide.shortLine}
                </p>
              </div>

              <div className="designer-featured-controls">
                <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="btn"
                    style={{
                      backgroundColor: "#ffffff",
                      color: "#111111",
                      borderColor: "#ffffff",
                    }}
                    onClick={() => setSelectedItem(currentSlide)}
                  >
                    Inspect Visual
                  </button>
                  {currentSlide.liveLink && (
                    <a
                      href={currentSlide.liveLink}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-secondary"
                      style={{
                        backgroundColor: "transparent",
                        color: "#ffffff",
                        borderColor: "rgba(255,255,255,0.45)",
                      }}
                    >
                      <span>Live Preview</span>
                      <ArrowUpRightIcon size={14} />
                    </a>
                  )}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "1.2rem" }}>
                  <button
                    type="button"
                    className="designer-icon-btn is-back"
                    aria-label="Previous featured visual"
                    onClick={() =>
                      setSlideIdx(
                        (prev) => (prev - 1 + featuredSlides.length) % featuredSlides.length
                      )
                    }
                  >
                    <ArrowLeftIcon size={16} />
                  </button>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.4rem" }}>
                    0{slideIdx + 1} / 0{featuredSlides.length}
                  </span>
                  <button
                    type="button"
                    className="designer-icon-btn"
                    aria-label="Next featured visual"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % featuredSlides.length)}
                  >
                    <ArrowRightIcon size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="filter-pills" role="tablist" aria-label="Filter design work">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`filter-pill ${filter === tab.id ? "is-active" : ""}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Studio97-Inspired Editorial Masonry Gallery */}
      <section className="section-dark">
        <div className="row">
          <div className="header-center">
            <h2>Creative Gallery</h2>
          </div>

          {/* Mobile 2-Column Masonry */}
          <div className="designer-masonry-mobile">
            {visibleWorks.map((item) => renderDesignCard(item))}
          </div>

          {/* Desktop/Tablet 3-Column Varied-Ratio Vertical Masonry */}
          <div className="designer-masonry-desktop">
            {columns.map((col, colIdx) => (
              <div key={colIdx} className="designer-col">
                {col.map((item) => renderDesignCard(item))}
              </div>
            ))}
          </div>

          <p
            style={{
              textAlign: "center",
              fontSize: "1.45rem",
              color: "#757575",
              marginTop: "5.2rem",
              marginBottom: 0,
            }}
          >
            Select any tile to view full proportions and color specifications. Concept
            explorations are marked inside each preview and can be swapped with new client
            assets anytime.
          </p>
        </div>
      </section>

      {/* Visual Inspection Lightbox */}
      {selectedItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
        >
          <div className="lightbox-dialog">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "2rem 2.4rem",
                borderBottom: "1px solid var(--color-border-subtle)",
              }}
            >
              <div>
                <span className="uppercase-eyebrow" style={{ marginBottom: "0.2rem" }}>
                  {selectedItem.category} &middot; {selectedItem.attributionLabel}
                </span>
                <h3 style={{ margin: 0 }}>{selectedItem.title}</h3>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                {visibleWorks.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="btn-secondary is-back"
                      aria-label="Previous design in lightbox"
                      onClick={() => {
                        const idx = visibleWorks.findIndex((i) => i.id === selectedItem.id);
                        setSelectedItem(
                          visibleWorks[(idx - 1 + visibleWorks.length) % visibleWorks.length]
                        );
                      }}
                      style={{
                        borderRadius: "8px",
                        padding: "0.7rem",
                        display: "inline-flex",
                        cursor: "pointer",
                      }}
                    >
                      <ArrowLeftIcon size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      aria-label="Next design in lightbox"
                      onClick={() => {
                        const idx = visibleWorks.findIndex((i) => i.id === selectedItem.id);
                        setSelectedItem(visibleWorks[(idx + 1) % visibleWorks.length]);
                      }}
                      style={{
                        borderRadius: "8px",
                        padding: "0.7rem",
                        display: "inline-flex",
                        cursor: "pointer",
                      }}
                    >
                      <ArrowRightIcon size={16} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setSelectedItem(null)}
                  style={{
                    background: "transparent",
                    border: 0,
                    fontSize: "2.6rem",
                    lineHeight: 1,
                    cursor: "pointer",
                    color: "var(--color-muted)",
                    padding: "0.6rem",
                  }}
                >
                  &times;
                </button>
              </div>
            </div>

            <div
              style={{
                aspectRatio: selectedItem.aspectRatio === "3/4" ? "4 / 3" : "16 / 10",
                backgroundColor: selectedItem.imageBg || "#f4f5f7",
                borderBottom: "1px solid var(--color-border-subtle)",
              }}
            >
              <img
                src={selectedItem.image}
                width={selectedItem.width}
                height={selectedItem.height}
                alt={selectedItem.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit:
                    selectedItem.aspectRatio === "3/4" || selectedItem.imageFit === "contain"
                      ? "contain"
                      : "cover",
                  objectPosition: "center",
                }}
              />
            </div>

            <div style={{ padding: "2.4rem" }}>
              <p style={{ marginBottom: "2rem" }}>{selectedItem.description}</p>

              <div className="tech-chips" style={{ marginBottom: "2rem" }}>
                {selectedItem.deliverables.map((del) => (
                  <span key={del} className="tech-chip">
                    {del}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1.6rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.8rem",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontSize: "1.4rem", color: "#757575", fontWeight: 600 }}>
                    Palette:
                  </span>
                  {selectedItem.palette.map((hex) => (
                    <span
                      key={hex}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.6rem",
                        fontSize: "1.25rem",
                        fontFamily: "var(--font-mono)",
                        padding: "0.3rem 0.8rem",
                        borderRadius: "6px",
                        border: "1px solid #e5e5e5",
                      }}
                    >
                      <span
                        style={{
                          width: "1rem",
                          height: "1rem",
                          borderRadius: "50%",
                          backgroundColor: hex,
                          border: "1px solid rgba(0,0,0,0.16)",
                        }}
                      />
                      {hex}
                    </span>
                  ))}
                </div>

                {selectedItem.liveLink && (
                  <a
                    href={selectedItem.liveLink}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn"
                  >
                    <span>Open Live Site</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
