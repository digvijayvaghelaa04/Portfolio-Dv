import { lazy, Suspense, useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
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

const ResumeModal = lazy(() =>
  import("./components/modals/ResumeModal").then((m) => ({ default: m.ResumeModal }))
);
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Experience } from "./sections/Experience";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { Contact } from "./sections/Contact";

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";

    const handleOpenResume = () => setIsResumeModalOpen(true);
    window.addEventListener("open-resume", handleOpenResume);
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

        <Analytics />
        <SpeedInsights />
      </div>
    </ThemeProvider>
  );
}
