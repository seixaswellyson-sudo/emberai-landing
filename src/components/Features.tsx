import { Send, BellRing, BadgeCheck } from "lucide-react";
import { SplitText } from "./SplitText";
import { Reveal } from "./Reveal";

const items = [
  { Icon: Send, title: "Sends your invoices", text: "Each invoice goes to your client the moment you finish it." },
  { Icon: BellRing, title: "Reminds clients", text: "A reminder goes out when an invoice comes due, so you do not have to." },
  { Icon: BadgeCheck, title: "Marks them paid", text: "When the money lands, the invoice is marked paid automatically." },
];

export function Features() {
  return (
    <section className="features" aria-labelledby="features-title">
      <div className="features-head">
        <p className="eyebrow">One billing workflow</p>
        <SplitText as="h2" id="features-title" text="Three jobs, handled" accent="handled" />
      </div>
      <ul className="feature-grid">
        {items.map(({ Icon, title, text }, i) => (
          <li key={title}>
            <Reveal delay={i * 0.12}>
              <article className="glass-card">
                <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="card-step" aria-hidden="true">0{i + 1}</span>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
