import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Search } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import { useTheme } from "../../context/ThemeContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = document.querySelectorAll("section");
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");
        if (scrollPosition >= top && scrollPosition < top + height && id) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
          scrolled
            ? "bg-[#F4F0E6]/95 dark:bg-[#181714]/95 border-[#B8AD9B]/60 dark:border-[#36322A]"
            : "bg-[#F4F0E6]/85 dark:bg-[#181714]/85 border-[#B8AD9B]/40 dark:border-[#36322A]/80"
        } backdrop-blur-sm`}
      >
        <div className="container-fluid">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="flex items-baseline gap-3 group"
            >
              <span className="font-serif font-semibold text-2xl tracking-tight text-[#25251F] dark:text-[#EFEAE0]">
                Digvijay Vaghela
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className={`py-1 text-sm font-medium tracking-wide transition-colors border-b ${
                      isActive
                        ? "text-[#25251F] dark:text-[#EFEAE0] border-[#555C43] dark:border-[#C49B6C]"
                        : "text-[#5A574E] dark:text-[#ABA292] border-transparent hover:text-[#25251F] dark:hover:text-[#EFEAE0]"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-2.5">
              <button
                type="button"
                data-magnetic
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("open-command-palette"))
                }
                className="flex items-center gap-2 px-3 py-1.5 border border-[#B8AD9B]/70 dark:border-[#36322A] text-[#5A574E] dark:text-[#ABA292] hover:text-[#25251F] dark:hover:text-[#EFEAE0] hover:border-[#25251F] dark:hover:border-[#EFEAE0] transition-colors font-mono-meta text-xs"
                title="Open command palette (Ctrl+K or /)"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Index</span>
                <span className="sr-only"> — Open command palette</span>
                <kbd aria-hidden="true" className="opacity-70 text-[10px]">⌘K</kbd>
              </button>

              <button
                type="button"
                data-magnetic
                onClick={toggleTheme}
                className="p-2 border border-[#B8AD9B]/70 dark:border-[#36322A] text-[#25251F] dark:text-[#EFEAE0] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                data-magnetic
                aria-label="Hire Me — Contact Digvijay for hiring or projects"
                onClick={() => scrollToSection("#contact")}
                className="px-4 py-2 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors"
              >
                Hire Me
              </button>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                data-magnetic
                onClick={toggleTheme}
                className="p-2 border border-[#B8AD9B]/70 dark:border-[#36322A] text-[#25251F] dark:text-[#EFEAE0]"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-[#25251F] dark:text-[#EFEAE0]"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-[#B8AD9B]/50 dark:border-[#36322A] bg-[#F4F0E6] dark:bg-[#181714] px-6 py-5 space-y-1">
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`flex items-center justify-between px-2 py-2.5 border-b border-[#B8AD9B]/30 dark:border-[#36322A]/60 text-sm font-medium ${
                    isActive
                      ? "text-[#555C43] dark:text-[#C49B6C]"
                      : "text-[#25251F] dark:text-[#EFEAE0]"
                  }`}
                >
                  <span>{item.name}</span>
                  <span className="font-mono-meta text-xs text-[#7B5832] dark:text-[#C49B6C]">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}

            <div className="pt-4 flex items-center justify-between gap-3">
              <span className="font-mono-meta text-xs text-[#5A574E] dark:text-[#ABA292]">
                {portfolioData.personal.location}
              </span>
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="px-5 py-2.5 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs uppercase tracking-[0.14em] font-semibold"
              >
                Contact Me
              </button>
            </div>
          </div>
        )}
      </nav>

      <div className="h-16 md:h-20" />
    </>
  );
}
