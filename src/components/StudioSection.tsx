import { SplitText } from "./SplitText";
import { TiltedGridHero } from "./ui/tilted-grid-hero";
import { studioPanels } from "../data/studio";

export function StudioSection() {
  return (
    <section className="studio" id="studio" aria-labelledby="studio-title">
      <div className="wrap studio-head">
        <SplitText id="studio-title" text="From the studio to the screen" />
        <p className="studio-lede">
          Brand identity, phase 2. Icon set, 24 glyphs. Print handoff files.
        </p>
      </div>

      <div className="wrap studio-band-wrap">
        <TiltedGridHero
          images={studioPanels}
          speed={5}
          tileHeight={30}
          aspectRatio={16 / 9}
          gap={6}
          axis={54}
          curve={72}
          fade={14}
          className="studio-band"
          aria-hidden="true"
        />
        <div className="studio-foot">
          <span>Costa Design Studio, INV-0142</span>
          <span>Due Dec 15</span>
        </div>
      </div>
    </section>
  );
}
