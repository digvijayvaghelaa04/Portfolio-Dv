import { lazy, Suspense, useEffect, useState } from "react";
import { Bot } from "lucide-react";

const PortfolioAssistantDrawer = lazy(() =>
  import("./PortfolioAssistantDrawer").then((m) => ({
    default: m.PortfolioAssistantDrawer,
  }))
);

export function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpenJarvis = () => setIsOpen(true);
    window.addEventListener("open-jarvis", handleOpenJarvis);
    return () => window.removeEventListener("open-jarvis", handleOpenJarvis);
  }, []);

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Jarvis assistant"
          className="hidden md:flex fixed z-40 left-8 bottom-[calc(24px+env(safe-area-inset-bottom))] bg-[#FAF7F0] dark:bg-[#211F1A] text-[#25251F] dark:text-[#EFEAE0] px-4 py-2.5 border border-[#B8AD9B] dark:border-[#36322A] items-center gap-2.5 hover:border-[#555C43] dark:hover:border-[#C49B6C] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors shadow-sm"
        >
          <Bot className="w-4 h-4 text-[#555C43] dark:text-[#C49B6C]" />
          <span className="font-mono-meta text-xs uppercase tracking-[0.14em] font-medium">
            Jarvis
          </span>
        </button>
      )}

      {isOpen && (
        <Suspense fallback={null}>
          <PortfolioAssistantDrawer onClose={() => setIsOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
