import { Check } from "@phosphor-icons/react";
import { invoice } from "../data/invoice";
import { EmberMark } from "./EmberMark";

export function InvoicePreview() {
  return (
    <figure className="preview enter enter-3" aria-labelledby="invoice-caption">
      <div className="invoice-record">
        <div className="record-bar">
          <span className="record-brand">
            <EmberMark size={14} />
            Invoicing, on autopilot
          </span>
          <span className="record-path mono">{invoice.path}</span>
        </div>

        <div className="invoice">
          <div className="invoice-head">
            <div>
              <div className="invoice-id">{invoice.id}</div>
              <div className="invoice-client">{invoice.client}</div>
            </div>
            <div className="invoice-total">
              <div className="amount">{invoice.amount}</div>
              <div className="due">{invoice.due}</div>
            </div>
          </div>

          <ul className="lines" aria-label="Invoice lines">
            {invoice.lines.map((line) => (
              <li
                className={line.compact ? "line line-mobile-hide" : "line"}
                key={line.label}
              >
                <span>{line.label}</span>
                <span>{line.amount}</span>
              </li>
            ))}
          </ul>

          <ul className="trail" aria-label="Invoice trail">
            {invoice.trail.map((entry) => {
              const paid = entry.state === "paid";
              return (
                <li
                  className={[
                    "trail-row",
                    paid ? "is-paid" : "",
                    entry.compact ? "trail-mobile-hide" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  key={entry.label}
                >
                  {paid ? (
                    <EmberMark size={15} />
                  ) : (
                    <Check size={15} strokeWidth={1.5} aria-hidden="true" />
                  )}
                  <span>{entry.label}</span>
                  <span className="when">{entry.date}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <figcaption className="sr-only" id="invoice-caption">
        Invoice INV-0142 for Costa Design Studio, $2,480.00, due Dec 15. Sent
        Dec 1, reminder sent Dec 8, paid in full and marked paid automatically
        Dec 10.
      </figcaption>
    </figure>
  );
}
