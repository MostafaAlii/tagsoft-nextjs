export const navItems = [
  "company",
  "services",
  "process",
  "systems",
  "work",
  "faq",
] as const;

export const invoice = {
  number: "#1048",
  lines: [
    { key: "install", qty: 2, amount: "12,000.00" },
    { key: "maintenance", qty: 1, amount: "3,600.00" },
    { key: "parts", qty: 4, amount: "2,820.00" },
  ],
  total: "18,420.00",
  modules: [
    { key: "quotes", locked: false },
    { key: "invoices", locked: false },
    { key: "stock", locked: false },
    { key: "returns", locked: true },
    { key: "treasury", locked: true },
  ],
} as const;
