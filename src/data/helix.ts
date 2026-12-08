export type HelixPanel = {
  src: string;
  title: string;
  alt: string;
};

/** Six panels of the same invoice; each is a different moment in its trail. */
export const helixPanels: HelixPanel[] = [
  {
    src: "./art/invoice-sent.svg",
    title: "Sent, Dec 1",
    alt: "INV-0142 sent to billing@costastudio.com on Dec 1",
  },
  {
    src: "./art/invoice-reminder.svg",
    title: "Reminder, Dec 8",
    alt: "Reminder sent on Dec 8, 7 days before the due date",
  },
  {
    src: "./art/invoice-paid.svg",
    title: "Paid, Dec 10",
    alt: "INV-0142 paid in full on Dec 10, marked paid automatically",
  },
  {
    src: "./art/invoice-due.svg",
    title: "Due Dec 15",
    alt: "The invoice window from Dec 1 to Dec 15",
  },
  {
    src: "./art/invoice-summary.svg",
    title: "Costa Design Studio",
    alt: "Invoice INV-0142 for Costa Design Studio, $2,480.00, due Dec 15",
  },
  {
    src: "./art/invoice-lines.svg",
    title: "$2,480.00",
    alt: "The three invoice lines totaling $2,480.00",
  },
];
