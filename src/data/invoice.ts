export type InvoiceLine = {
  label: string;
  amount: string;
  compact?: boolean;
};

export type TrailEntry = {
  label: string;
  date: string;
  state: "sent" | "reminder" | "paid";
  compact?: boolean;
};

export const invoice = {
  id: "INV-0142",
  path: "emberai.app/invoices/INV-0142",
  client: "Costa Design Studio",
  amount: "$2,480.00",
  due: "Due Dec 15",
  email: "billing@costastudio.com",
  lines: [
    { label: "Brand identity, phase 2", amount: "$1,800.00" },
    { label: "Icon set, 24 glyphs", amount: "$560.00" },
    { label: "Print handoff files", amount: "$120.00", compact: true },
  ] satisfies InvoiceLine[],
  trail: [
    {
      label: "Sent to billing@costastudio.com",
      date: "Dec 1",
      state: "sent",
    },
    {
      label: "Reminder sent, 7 days before due date",
      date: "Dec 8",
      state: "reminder",
      compact: true,
    },
    {
      label: "Paid in full, marked paid automatically",
      date: "Dec 10",
      state: "paid",
    },
  ] satisfies TrailEntry[],
} as const;
