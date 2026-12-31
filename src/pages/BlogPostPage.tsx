import React from "react";
import { Link, useParams } from "react-router-dom";
import { BLOG_POSTS, SITE_AUTHOR } from "../data/siteData";
import { ThumbnailArtwork } from "../components/graphics/ThumbnailArtwork";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { NotFoundPage } from "./NotFoundPage";
import authorAvatarImg from "../assets/personal/blog-author-avatar.webp";

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ category?: string; slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useDocumentTitle(
    post ? `${post.title} - ${SITE_AUTHOR}` : `Article not found - ${SITE_AUTHOR}`,
    post?.excerpt,
    {
      canonicalPath: post ? `/blog/${post.category}/${post.slug}` : "/blog",
      ogType: "article",
      robots: "noindex, follow",
    }
  );

  if (!post) {
    return <NotFoundPage />;
  }

  const recentArticles = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 5);

  return (
    <section className="section-main page-compact">
      <div className="row-narrow">
        <div style={{ marginBottom: "1.4rem" }}>
          <Link
            to={`/blog/${post.category}`}
            className="uppercase-eyebrow"
            style={{ display: "inline-block" }}
          >
            {post.categoryLabel}
          </Link>
        </div>

        <h1 style={{ fontSize: "clamp(3.2rem, 5vw, 5.4rem)", marginBottom: "1.6rem" }}>
          {post.title}
        </h1>

        <p className="intro">{post.excerpt}</p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.2rem",
            fontSize: "1.5rem",
            color: "#757575",
            marginBottom: "3.2rem",
          }}
        >
          <img
            src={authorAvatarImg}
            alt={SITE_AUTHOR}
            style={{
              width: "4rem",
              height: "4rem",
              borderRadius: "50%",
              objectFit: "cover",
              border: "1px solid #e5e5e5",
            }}
          />
          <span>
            <strong style={{ fontWeight: 600 }}>{SITE_AUTHOR}</strong> &middot;{" "}
            {post.updatedAt} &middot; {post.readTime}
          </span>
        </div>

        <div
          style={{
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            marginBottom: "4rem",
          }}
        >
          <ThumbnailArtwork theme={post.visualTheme} title={post.title} />
        </div>

        {post.sections.map((section) => (
          <div key={section.heading} style={{ marginBottom: "3.6rem" }}>
            <h2 style={{ fontWeight: 600, fontSize: "2.8rem" }}>{section.heading}</h2>
            <p>{section.body}</p>
            {section.tipNote && (
              <div
                style={{
                  backgroundColor: "#fafafa",
                  borderLeft: "4px solid #111111",
                  padding: "1.6rem 2rem",
                  borderRadius: "0 8px 8px 0",
                  fontSize: "1.7rem",
                  color: "#444444",
                }}
              >
                {section.tipNote}
              </div>
            )}
          </div>
        ))}

        {/* Bottom CTA */}
        <div
          style={{
            backgroundColor: "#fafafa",
            border: "1px solid #e5e5e5",
            borderRadius: "12px",
            padding: "3.2rem",
            marginTop: "4.8rem",
            marginBottom: "4.8rem",
          }}
        >
          <h3 style={{ marginBottom: "1rem" }}>Want more UI design tips?</h3>
          <p style={{ marginBottom: "2.4rem", color: "#666666" }}>
            Explore structured guides, token architecture, and curated design checklists.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.4rem" }}>
            <Link to="/designer" className="btn">
              Explore Designer showcase
            </Link>
            <Link to="/developer" className="btn btn-secondary">
              Explore Developer projects
            </Link>
          </div>
        </div>

        <hr className="content-divider" />

        <div>
          <h3 style={{ marginBottom: "1.8rem" }}>Recent articles</h3>
          <ul className="clean-list">
            {recentArticles.map((article) => (
              <li key={article.slug} style={{ marginBottom: "1rem" }}>
                <Link
                  to={`/blog/${article.category}/${article.slug}`}
                  style={{
                    textDecoration: "underline",
                    textDecorationColor: "#cccccc",
                    textUnderlineOffset: "3px",
                  }}
                >
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
