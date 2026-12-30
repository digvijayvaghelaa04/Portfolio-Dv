import { useState, useEffect } from "react";

const sections = [
  { id: "home", num: "01", label: "Cover" },
  { id: "projects", num: "02", label: "Projects" },
  { id: "skills", num: "03", label: "Skills" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "about", num: "05", label: "About" },
  { id: "services", num: "06", label: "Services" },
  { id: "contact", num: "07", label: "Contact" },
];

export function ScrollProgress() {
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const visible = y > 280;
      setIsVisible(visible);
      if (!visible) return;

      let current = sections[0].id;
      const midpoint = window.innerHeight / 2;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && y >= element.offsetTop - midpoint) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    const raf = window.requestAnimationFrame(handleScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      aria-label="Section index"
      className={`fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollTo(section.id)}
            aria-label={`Scroll to ${section.label}`}
            className="group relative flex items-center justify-end gap-2.5 py-0.5"
          >
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#5A574E] dark:text-[#ABA292] opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
              {section.label}
            </span>
            <span
              className={`block transition-all duration-300 ${
                isActive
                  ? "w-5 h-[2px] bg-[#555C43] dark:bg-[#C49B6C]"
                  : "w-2 h-[1px] bg-[#B8AD9B] dark:bg-[#454035] group-hover:w-3.5 group-hover:bg-[#25251F] dark:group-hover:bg-[#EFEAE0]"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
