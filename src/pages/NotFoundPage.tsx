import React from "react";
import { Link } from "react-router-dom";
import { SITE_AUTHOR } from "../data/portfolioContent";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export const NotFoundPage: React.FC = () => {
  useDocumentTitle(
    `Page not found — ${SITE_AUTHOR}`,
    "The requested page could not be found.",
    {
      robots: "noindex, follow",
    }
  );

  return (
    <section className="section-main">
      <div className="row-narrow" style={{ textAlign: "center", padding: "4rem 0" }}>
        <span className="uppercase-eyebrow">404</span>
        <h1>page not found.</h1>
        <p className="intro">
          The page you are looking for does not exist or may have moved.
        </p>
        <div style={{ display: "flex", gap: "1.6rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/" className="btn">
            Back to home
          </Link>
          <Link to="/portfolio" className="btn btn-secondary">
            View portfolio
          </Link>
        </div>
      </div>
    </section>
  );
};
