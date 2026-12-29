import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Home,
  User,
  Code2,
  Briefcase,
  Mail,
  Download,
  Github,
  Linkedin,
  Bot,
  X,
  Wrench,
} from "lucide-react";
import { portfolioData } from "../../data/portfolioData";

type Command = {
  id: string;
  label: string;
  icon: React.ElementType;
  action: () => void;
  category: string;
};

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 180);
  };

  const openExternal = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  const commands: Command[] = [
    {
      id: "home",
      label: "Go to Cover (Home)",
      icon: Home,
      category: "Navigation",
      action: () => scrollTo("home"),
    },
    {
      id: "projects",
      label: "01 · Live Projects",
      icon: Briefcase,
      category: "Navigation",
      action: () => scrollTo("projects"),
    },
    {
      id: "skills",
      label: "02 · Technical Capabilities",
      icon: Code2,
      category: "Navigation",
      action: () => scrollTo("skills"),
    },
    {
      id: "experience",
      label: "03 · Experience & Education",
      icon: Briefcase,
      category: "Navigation",
      action: () => scrollTo("experience"),
    },
    {
      id: "about",
      label: "04 · About Digvijay",
      icon: User,
      category: "Navigation",
      action: () => scrollTo("about"),
    },
    {
      id: "services",
      label: "05 · Client Services",
      icon: Wrench,
      category: "Navigation",
      action: () => scrollTo("services"),
    },
    {
      id: "contact",
      label: "06 · Contact",
      icon: Mail,
      category: "Navigation",
      action: () => scrollTo("contact"),
    },
    {
      id: "resume",
      label: "Preview / Download Resume",
      icon: Download,
      category: "Actions",
      action: () => {
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent("open-resume"));
      },
    },
    {
      id: "jarvis",
      label: "Open Jarvis Concierge",
      icon: Bot,
      category: "Actions",
      action: () => {
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent("open-jarvis"));
      },
    },
    {
      id: "linkedin",
      label: "Open LinkedIn",
      icon: Linkedin,
      category: "Links",
      action: () => openExternal(portfolioData.social.linkedin),
    },
    {
      id: "github",
      label: "Open GitHub",
      icon: Github,
      category: "Links",
      action: () => openExternal(portfolioData.social.github),
    },
  ];

  const filteredCommands = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  );

  const categories = Array.from(
    new Set(filteredCommands.map((c) => c.category))
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [search, isOpen]);

  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener("open-command-palette", handleOpenEvent);
    return () =>
      window.removeEventListener("open-command-palette", handleOpenEvent);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        return;
      }
      if (e.key === "/" && !isOpen) {
        if (
          document.activeElement?.tagName !== "INPUT" &&
          document.activeElement?.tagName !== "TEXTAREA"
        ) {
          e.preventDefault();
          setIsOpen(true);
        }
        return;
      }
      if (!isOpen) return;

      if (e.key === "Escape") {
        setIsOpen(false);
      } else if (e.key === "ArrowDown" && filteredCommands.length > 0) {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === "ArrowUp" && filteredCommands.length > 0) {
        e.preventDefault();
        setSelectedIndex(
          (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
      } else if (e.key === "Enter" && filteredCommands[selectedIndex]) {
        e.preventDefault();
        filteredCommands[selectedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex]);

  useEffect(() => {
    if (!isOpen) {
      setSearch("");
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-[#25251F]/60 dark:bg-black/70 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-2xl bg-[#FAF7F0] dark:bg-[#211F1A] border border-[#B8AD9B] dark:border-[#36322A] shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center px-4 py-3.5 border-b border-[#B8AD9B]/60 dark:border-[#36322A]">
              <Search className="w-4 h-4 text-[#5A574E] dark:text-[#ABA292] mr-3 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sections, actions, or links..."
                aria-label="Search commands"
                className="flex-1 bg-transparent border-none outline-none text-[#25251F] dark:text-[#EFEAE0] placeholder-[#7B7567] text-base"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[#5A574E] dark:text-[#ABA292] hover:text-[#25251F] dark:hover:text-[#EFEAE0] transition-colors"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <div className="py-12 text-center font-mono-meta text-xs uppercase tracking-wider text-[#5A574E] dark:text-[#ABA292]">
                  No index entries for &ldquo;{search}&rdquo;
                </div>
              ) : (
                categories.map((category) => (
                  <div key={category} className="mb-2 last:mb-0">
                    <div className="px-3 py-2 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#A17C52] dark:text-[#C49B6C]">
                      {category}
                    </div>
                    {filteredCommands
                      .filter((c) => c.category === category)
                      .map((cmd) => {
                        const globalIndex = filteredCommands.findIndex(
                          (item) => item.id === cmd.id
                        );
                        const isSelected = globalIndex === selectedIndex;
                        return (
                          <button
                            key={cmd.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(globalIndex)}
                            onClick={cmd.action}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                              isSelected
                                ? "bg-[#E8E0D0] dark:bg-[#2E2A22]"
                                : "hover:bg-[#E8E0D0]/60 dark:hover:bg-[#26231D]"
                            }`}
                          >
                            <cmd.icon
                              className={`w-4 h-4 shrink-0 ${
                                isSelected
                                  ? "text-[#555C43] dark:text-[#C49B6C]"
                                  : "text-[#5A574E] dark:text-[#ABA292]"
                              }`}
                            />
                            <span className="flex-1 text-sm font-medium text-[#25251F] dark:text-[#EFEAE0]">
                              {cmd.label}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#E8E0D0]/60 dark:bg-[#181714] border-t border-[#B8AD9B]/60 dark:border-[#36322A] flex items-center justify-between font-mono-meta text-[11px] text-[#5A574E] dark:text-[#ABA292]">
              <span>↑↓ + Enter to select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
