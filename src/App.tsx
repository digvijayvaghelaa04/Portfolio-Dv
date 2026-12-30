import { lazy, Suspense, useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { MobileDock } from "./components/layout/MobileDock";
import { ScrollProgress } from "./components/common/ScrollProgress";
import { PremiumBackground } from "./components/common/PremiumBackground";
import { EditorialCursor } from "./components/common/EditorialCursor";
import { PortfolioAssistant } from "./components/modals/PortfolioAssistant";
import { CommandPalette } from "./components/modals/CommandPalette";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Experience } from "./sections/Experience";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { Contact } from "./sections/Contact";

const ResumeModal = lazy(() =>
  import("./components/modals/ResumeModal").then((m) => ({ default: m.ResumeModal }))
);

const VercelTelemetry = lazy(() =>
  import("./components/common/VercelTelemetry").then((m) => ({
    default: m.VercelTelemetry,
  }))
);

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [enableTelemetry, setEnableTelemetry] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";

    const handleOpenResume = () => setIsResumeModalOpen(true);
    window.addEventListener("open-resume", handleOpenResume);

    const host = window.location.hostname;
    const isLocalHost = host === "localhost" || host === "127.0.0.1" || host === "";
    if (!isLocalHost) {
      setEnableTelemetry(true);
    }

    return () => window.removeEventListener("open-resume", handleOpenResume);
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen text-[#25251F] dark:text-[#EFEAE0] overflow-x-hidden transition-colors duration-300 relative">
        <PremiumBackground />
        <EditorialCursor />
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <About />
          <Services />
          <Contact />
        </main>
        <Footer />

        <PortfolioAssistant />
        <CommandPalette />
        <MobileDock />
        <ScrollProgress />
        {isResumeModalOpen && (
          <Suspense fallback={null}>
            <ResumeModal
              isOpen={isResumeModalOpen}
              onClose={() => setIsResumeModalOpen(false)}
            />
          </Suspense>
        )}

        {enableTelemetry && (
          <Suspense fallback={null}>
            <VercelTelemetry />
          </Suspense>
        )}
      </div>
    </ThemeProvider>
  );
}
