import { SplitText } from "./SplitText";
import { Reveal } from "./Reveal";
import { InvoicePreview } from "./InvoicePreview";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="intro enter">
        <SplitText as="h1" id="hero-title" text="Get paid without chasing invoices" />
        <p className="subhead">
          EmberAI sends your invoices, reminds clients when they come due and
          marks them paid. The whole billing workflow, in one place.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#start">
            Get started free
          </a>
          <a className="btn btn-secondary" href="#trail">
            See how it works
          </a>
        </div>
        <p className="hero-note">Free to start</p>
      </div>
      <div data-parallax="18"><Reveal delay={0.2}><InvoicePreview /></Reveal></div>
    </section>
  );
}
