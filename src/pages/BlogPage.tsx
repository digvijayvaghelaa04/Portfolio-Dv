import React from "react";
import { Link, useParams } from "react-router-dom";
import { BLOG_POSTS, SITE_AUTHOR } from "../data/siteData";
import { ThumbnailArtwork } from "../components/graphics/ThumbnailArtwork";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import authorAvatarImg from "../assets/personal/blog-author-avatar.webp";

const POSTS_PER_PAGE = 10;

export const BlogPage: React.FC = () => {
  const { page, category } = useParams<{ page?: string; category?: string }>();
  const currentPage = Math.max(1, Number.parseInt(page || "1", 10) || 1);

  const filteredPosts = category
    ? BLOG_POSTS.filter((p) => p.category === category)
    : BLOG_POSTS;

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const start = (safePage - 1) * POSTS_PER_PAGE;
  const visiblePosts = filteredPosts.slice(start, start + POSTS_PER_PAGE);

  const categories = Array.from(
    new Map(BLOG_POSTS.map((p) => [p.category, p.categoryLabel])).entries()
  );

  useDocumentTitle(
    category
      ? `${categories.find((c) => c[0] === category)?.[1] || "Design"} blog - ${SITE_AUTHOR}`
      : `Design blog - ${SITE_AUTHOR}`,
    "Learn UI design, UX design, and design systems through concise visual articles.",
    {
      canonicalPath: "/blog",
      robots: "noindex, follow",
    }
  );

  return (
    <section className="section-main page-compact">
      <div className="row-narrow">
        <h1 style={{ fontSize: "clamp(3.6rem, 5vw, 5.6rem)", marginBottom: "2.4rem" }}>
          blog.
        </h1>

        {/* Category quick filter */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "4rem",
          }}
          aria-label="Blog categories"
        >
          <Link
            to="/blog"
            style={{
              padding: "0.6rem 1.4rem",
              borderRadius: "999px",
              fontSize: "1.4rem",
              fontWeight: 600,
              backgroundColor: !category ? "#111111" : "#f5f5f5",
              color: !category ? "#ffffff" : "#555555",
            }}
          >
            All articles
          </Link>
          {categories.map(([slug, label]) => (
            <Link
              key={slug}
              to={`/blog/${slug}`}
              style={{
                padding: "0.6rem 1.4rem",
                borderRadius: "999px",
                fontSize: "1.4rem",
                fontWeight: 600,
                backgroundColor: category === slug ? "#111111" : "#f5f5f5",
                color: category === slug ? "#ffffff" : "#555555",
              }}
            >
              {label}
            </Link>
          ))}
        </div>

        {visiblePosts.map((post, idx) => (
          <article key={post.slug}>
            <Link
              to={`/blog/${post.category}/${post.slug}`}
              style={{
                display: "block",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                marginBottom: "2.4rem",
              }}
            >
              <div style={{ aspectRatio: "16 / 10", backgroundColor: "#f4f5f7" }}>
                <ThumbnailArtwork theme={post.visualTheme} title={post.title} />
              </div>
            </Link>

            <h2
              style={{
                fontSize: "clamp(3.2rem, 5vw, 5.6rem)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.06em",
                marginBottom: "1.4rem",
              }}
            >
              <Link to={`/blog/${post.category}/${post.slug}`}>{post.title}</Link>
            </h2>

            <p className="intro" style={{ fontSize: "2.1rem", marginBottom: "2rem" }}>
              {post.excerpt}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
                fontSize: "1.5rem",
                color: "#757575",
              }}
            >
              <img
                src={authorAvatarImg}
                alt={SITE_AUTHOR}
                style={{
                  width: "3.6rem",
                  height: "3.6rem",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1px solid #e5e5e5",
                }}
              />
              <span>
                By <strong style={{ fontWeight: 600 }}>{SITE_AUTHOR}</strong> &middot;{" "}
                {post.updatedAt} &middot; {post.readTime}
              </span>
            </div>

            {idx < visiblePosts.length - 1 && <hr className="content-divider" />}
          </article>
        ))}

        {totalPages > 1 && (
          <>
            <hr className="content-divider" />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {safePage > 1 ? (
                <Link
                  to={safePage === 2 ? "/blog" : `/blog/page/${safePage - 1}`}
                  className="btn btn-secondary"
                >
                  &laquo; Previous Page
                </Link>
              ) : (
                <span />
              )}

              <span style={{ fontSize: "1.5rem", color: "#757575" }}>
                Page {safePage} of {totalPages}
              </span>

              {safePage < totalPages ? (
                <Link to={`/blog/page/${safePage + 1}`} className="btn btn-secondary">
                  Next Page &raquo;
                </Link>
              ) : (
                <span />
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
