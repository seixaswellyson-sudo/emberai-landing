import { ConceptBadge } from "./components/ConceptBadge";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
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
        <HelixSection />
        <StudioSection />
        <ClosingCta />
      </main>
      <Footer />
      <ConceptBadge />
    </div>
  );
}
