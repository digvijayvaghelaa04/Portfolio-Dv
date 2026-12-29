import { useEffect, useState } from "react";
import { Home, Briefcase, Bot, FileText, Mail } from "lucide-react";

export function MobileDock() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const pos = window.scrollY + window.innerHeight / 3;
      for (const id of ["home", "projects", "contact"]) {
        const el = document.getElementById(id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveId(id);
          return;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { id: "home", label: "Home", icon: Home, action: () => scrollTo("home") },
    {
      id: "projects",
      label: "Projects",
      icon: Briefcase,
      action: () => scrollTo("projects"),
    },
    {
      id: "jarvis",
      label: "Jarvis",
      icon: Bot,
      action: () => window.dispatchEvent(new CustomEvent("open-jarvis")),
    },
    {
      id: "resume",
      label: "Resume",
      icon: FileText,
      action: () => window.dispatchEvent(new CustomEvent("open-resume")),
    },
    {
      id: "contact",
      label: "Contact",
      icon: Mail,
      action: () => scrollTo("contact"),
    },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#F4F0E6]/95 dark:bg-[#181714]/95 backdrop-blur-sm border-t border-[#B8AD9B]/70 dark:border-[#36322A] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.action}
              className={`flex flex-col items-center justify-center px-3 py-1.5 transition-colors ${
                isActive
                  ? "text-[#555C43] dark:text-[#C49B6C]"
                  : "text-[#5A574E] dark:text-[#ABA292] hover:text-[#25251F] dark:hover:text-[#EFEAE0]"
              }`}
            >
              <item.icon className="w-4 h-4 mb-1" />
              <span className="font-mono-meta text-[10px] uppercase tracking-wider">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
