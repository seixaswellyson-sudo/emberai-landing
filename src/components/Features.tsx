import { motion, useReducedMotion } from "motion/react";
import { SplitText } from "./SplitText";

const rows = [
  { n: "01", title: "Sends your invoices", text: "Each invoice goes to your client the moment you finish it.", line: "Sent to billing@costastudio.com", when: "Dec 1" },
  { n: "02", title: "Reminds clients", text: "A reminder goes out when an invoice comes due, so you do not have to.", line: "Reminder sent, 7 days before due date", when: "Dec 8" },
  { n: "03", title: "Marks them paid", text: "When the money lands, the invoice is marked paid automatically.", line: "Paid in full, marked paid automatically", when: "Dec 10", paid: true },
];

export function Features() {
  const reduce = useReducedMotion();
  return (
    <section className="features" aria-labelledby="features-title">
      <div className="features-head">
        <p className="eyebrow">One billing workflow</p>
        <SplitText as="h2" id="features-title" text="Three jobs, handled" accent="handled" />
      </div>
      <ol className="f-list">
        {rows.map((r, i) => (
          <li key={r.n} className="f-row">
            <motion.div
              className="f-copy"
              initial={{ opacity: reduce ? 1 : 0, x: reduce ? 0 : i % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 150, damping: 14 }}
            >
              <span className="f-n">{r.n}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </motion.div>
            <motion.div
              className={"f-visual" + (r.paid ? " is-paid" : "")}
              initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 150, damping: 12, delay: 0.1 }}
              aria-hidden="true"
            >
              <span>{r.line}</span>
              <b>{r.when}</b>
            </motion.div>
          </li>
        ))}
      </ol>
    </section>
  );
}
