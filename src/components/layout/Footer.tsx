import React from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS, SITE_AUTHOR } from "../../data/siteData";
import { ChevronUpIcon } from "../graphics/ArrowIcons";

export const Footer: React.FC = () => {
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isNavActive = (to: string) => {
    if (to === "/designer") {
      return location.pathname === "/designer" || location.pathname === "/design";
    }
    if (to === "/developer") {
      return (
        location.pathname === "/developer" ||
        location.pathname.startsWith("/developer/") ||
        location.pathname === "/development"
      );
    }
    if (to === "/portfolio") {
      return location.pathname === "/portfolio" || location.pathname === "/about";
    }
    return location.pathname === to;
  };

  return (
    <footer className="site-footer" id="footer">
      <button
        type="button"
        className="footer-top-tab"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <ChevronUpIcon size={22} />
      </button>

      <div className="footer-inner">
        <Link to="/" className="footer-copyright" aria-label={`${SITE_AUTHOR} home`}>
          &copy; {new Date().getFullYear()} {SITE_AUTHOR}
        </Link>

        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={isNavActive(item.to) ? "active" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};
