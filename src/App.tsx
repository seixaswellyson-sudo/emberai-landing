import { ConceptBadge } from "./components/ConceptBadge";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HelixSection } from "./components/HelixSection";
import { StudioSection } from "./components/StudioSection";
import { ClosingCta } from "./components/ClosingCta";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Features />
        <HelixSection />
        <StudioSection />
        <ClosingCta />
      </main>
      <Footer />
      <ConceptBadge />
    </div>
  );
}
