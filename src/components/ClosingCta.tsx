import { SplitText } from "./SplitText";
export function ClosingCta() {
  return (
    <section className="close" id="start" aria-labelledby="close-title">
      <div className="wrap close-inner">
        <SplitText id="close-title" text="The whole billing workflow, in one place." />
        <div className="close-cta">
          <div className="close-actions">
            <a
              className="btn btn-primary"
              href="mailto:hello@emberai.example?subject=EmberAI%20access"
            >
              Get started free
            </a>
            <a className="btn btn-secondary" href="#trail">
              See how it works
            </a>
          </div>
          <p className="close-note">Free to start</p>
        </div>
      </div>
    </section>
  );
}
