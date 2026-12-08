import { motion, useReducedMotion } from "motion/react";

type Props = { text: string; as?: "h1" | "h2"; id?: string; className?: string; delay?: number; accent?: string };

/** Letter-by-letter reveal inside a word mask, driven by Motion. */
export function SplitText({ text, as = "h2", id, className, delay = 0, accent }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(" ");
  let n = 0;
  return (
    <Tag id={id} className={className} aria-label={text} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true" className={accent && w.toLowerCase().replace(/[^a-z]/g, "").startsWith(accent) ? "accent-word" : undefined} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
          {Array.from(w).map((c, ci) => {
            const i = n++;
            return (
              <motion.span
                key={ci}
                style={{ display: "inline-block" }}
                variants={{ hidden: { y: reduce ? 0 : "110%", opacity: reduce ? 1 : 0 }, show: { y: 0, opacity: 1 } }}
                transition={{ type: "spring", stiffness: 150, damping: 14, delay: delay + i * 0.022 }}
              >
                {c}
              </motion.span>
            );
          })}
          {wi < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
