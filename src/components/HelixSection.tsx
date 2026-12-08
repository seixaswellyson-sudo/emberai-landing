import { HelixRibbonHero } from "./ui/helix-ribbon-hero";
import { helixPanels } from "../data/helix";

export function HelixSection() {
  return (
    <div className="trail-section" id="trail">
      <HelixRibbonHero
        height="100svh"
        screens={4}
        greeting="Every invoice"
        name="followed through"
        portrait="./art/invoice-seal.svg"
        portraitAlt="Invoice INV-0142 for Costa Design Studio, $2,480.00, paid in full"
        projects={helixPanels}
        count="3 steps"
        bio="EmberAI sends your invoices, reminds clients when they come due and marks them paid."
        scrollHint="Scroll down"
        background="#c2410c"
        foreground="#f7f4ee"
        autoPlay={false}
        fontHref={null}
        label="Invoice trail"
        headingId="trail-title"
      />
    </div>
  );
}
