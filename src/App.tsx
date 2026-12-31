import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { ScrollToTop } from "./components/common/ScrollToTop";
import { HomePage } from "./pages/HomePage";

const DesignerPage = lazy(() =>
  import("./pages/DesignerPage").then((m) => ({ default: m.DesignerPage }))
);
const DeveloperPage = lazy(() =>
  import("./pages/DeveloperPage").then((m) => ({ default: m.DeveloperPage }))
);
const PortfolioPage = lazy(() =>
  import("./pages/PortfolioPage").then((m) => ({ default: m.PortfolioPage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage }))
);

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="site-wrapper">
        <Header />
        <main id="main-content" className="site-main" tabIndex={-1}>
          <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
            <Routes>
              {/* Core Portfolio Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/designer" element={<DesignerPage />} />
              <Route path="/developer" element={<DeveloperPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Top-Level Compatibility Redirects */}
              <Route path="/about" element={<Navigate to="/portfolio" replace />} />
              <Route path="/design" element={<Navigate to="/designer" replace />} />
              <Route path="/development" element={<Navigate to="/developer" replace />} />
              <Route path="/learn-ui-design" element={<Navigate to="/designer" replace />} />

              {/* All Unknown & Removed Detail URLs -> 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
