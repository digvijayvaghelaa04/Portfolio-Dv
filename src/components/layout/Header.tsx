import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS, SITE_AUTHOR } from "../../data/portfolioContent";
import { LogoMark } from "../graphics/LogoMark";

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isNavActive = (to: string) => {
    if (to === "/designer") {
      return location.pathname === "/designer" || location.pathname === "/design";
    }
    if (to === "/developer") {
      return location.pathname === "/developer" || location.pathname === "/development";
    }
    if (to === "/portfolio") {
      return location.pathname === "/portfolio" || location.pathname === "/about";
    }
    return location.pathname === to;
  };

  return (
    <header className="site-header" id="header">
      <div className="header-inner">
        <Link
          to="/"
          className="header-logo"
          aria-label={`${SITE_AUTHOR} homepage`}
        >
          <LogoMark />
        </Link>

        <nav className="header-nav-desktop" aria-label="Primary navigation">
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

        <button
          type="button"
          className={`hamburger-btn ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-nav-list">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={isNavActive(item.to) ? "active" : undefined}
                tabIndex={menuOpen ? 0 : -1}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};
