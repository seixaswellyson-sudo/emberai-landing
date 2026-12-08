import { MotionLink } from "./MotionLink";
import { SplitText } from "./SplitText";
export function ClosingCta() {
  return (
    <section className="close" id="start" aria-labelledby="close-title">
      <div className="wrap close-inner">
        <SplitText id="close-title" text="The whole billing workflow, in one place." />
        <div className="close-cta">
          <div className="close-actions">
            <MotionLink
              className="btn btn-primary"
              href="mailto:hello@emberai.example?subject=EmberAI%20access"
            >
              Get started free
            </MotionLink>
            <MotionLink className="btn btn-secondary" href="#trail">
              See how it works
            </MotionLink>
          </div>
          <p className="close-note">Free to start</p>
        </div>
      </div>
    </section>
  );
}
