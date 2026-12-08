import { MotionLink } from "./MotionLink";
import { SplitText } from "./SplitText";
import { Reveal } from "./Reveal";
import { motion, useReducedMotion } from "motion/react";
import { BellRinging as BellRing, SealCheck as BadgeCheck } from "@phosphor-icons/react";
import { InvoicePreview } from "./InvoicePreview";

export function Hero() {
  const reduce = useReducedMotion();
  const float = (d: number) => (reduce ? {} : { animate: { y: [0, -10, 0] }, transition: { duration: 5 + d, repeat: Infinity, ease: "easeInOut" as const } });
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-panel" data-parallax="24" />
        <span className="hero-dots" />
      </div>
      <div className="intro enter">
        <SplitText as="h1" id="hero-title" text="Get paid without chasing invoices" accent="invoices" />
        <p className="subhead">
          EmberAI sends your invoices, reminds clients when they come due and
          marks them paid. The whole billing workflow, in one place.
        </p>
        <div className="hero-actions">
          <MotionLink className="btn btn-primary" href="#start">
            Get started free
          </MotionLink>
          <MotionLink className="btn btn-secondary" href="#trail">
            See how it works
          </MotionLink>
        </div>
        <p className="hero-note">Free to start</p>
      </div>
      <div className="hero-stage" data-parallax="18">
        <Reveal delay={0.2}><InvoicePreview /></Reveal>
        <motion.div className="chip chip-a" {...float(0)}>
          <BellRing size={18} weight="regular" aria-hidden="true" />
          <span><b>Reminder sent</b><small>7 days before due</small></span>
        </motion.div>
        <motion.div className="chip chip-b" {...float(1.5)}>
          <BadgeCheck size={18} weight="regular" aria-hidden="true" />
          <span><b>Paid in full</b><small>$2,480.00, Dec 10</small></span>
        </motion.div>
      </div>
    </section>
  );
}
