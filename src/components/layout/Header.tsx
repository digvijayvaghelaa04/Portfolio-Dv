import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS, SITE_AUTHOR } from "../../data/siteData";
import { LogoMark } from "../graphics/LogoMark";
import { MoonIcon, SunIcon } from "../graphics/ArrowIcons";

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === "undefined") return false;
    return document.documentElement.getAttribute("data-theme") === "dark";
  });
  const location = useLocation();

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.setAttribute("data-theme", "dark");
      try {
        localStorage.setItem("dv-portfolio-theme", "dark");
      } catch {
        // Ignore storage write restrictions
      }
    } else {
      document.documentElement.removeAttribute("data-theme");
      try {
        localStorage.setItem("dv-portfolio-theme", "light");
      } catch {
        // Ignore storage write restrictions
      }
    }
  };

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

        <div className="header-actions-right">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </button>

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
