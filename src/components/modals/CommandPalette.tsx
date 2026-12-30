import { lazy, Suspense, useEffect, useState } from "react";

const CommandPaletteModal = lazy(() =>
  import("./CommandPaletteModal").then((m) => ({
    default: m.CommandPaletteModal,
  }))
);

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        return;
      }
      if (e.key === "/") {
        setIsOpen((prev) => {
          if (prev) return prev;
          const activeTag = document.activeElement?.tagName;
          if (activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
            e.preventDefault();
            return true;
          }
          return prev;
        });
      }
    };

    window.addEventListener("open-command-palette", handleOpenEvent);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("open-command-palette", handleOpenEvent);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <Suspense fallback={null}>
      <CommandPaletteModal onClose={() => setIsOpen(false)} />
    </Suspense>
  );
}
