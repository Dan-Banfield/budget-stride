export const CATEGORY_COLORS = {
  "Food and Drink": "#d2b48c",
  "Shopping": "#bfa37e",
  "Entertainment": "#ccb392",
  "Social": "#b79363",
  "Subscriptions": "#a0886a",
  "Misc": "#93836e",
} as const;

export type CategoryName = keyof typeof CATEGORY_COLORS;

export interface Transaction {
  id: string;
  date: string;
  name: string;
  amount: number;
  category: CategoryName;
}

export interface Budget {
  id: string;
  name: string;
  amount: number;
  deadline: string;
  purpose: string;
  createdAt: string;
}

export const mockTransactions: Transaction[] = [
  { id: "1", date: "2026-03-20", name: "Grocery Store", amount: 45.50, category: "Food and Drink" },
  { id: "2", date: "2026-03-19", name: "Coffee Shop", amount: 5.25, category: "Food and Drink" },
  { id: "3", date: "2026-03-18", name: "Restaurant", amount: 32.00, category: "Food and Drink" },
  { id: "4", date: "2026-03-20", name: "Online Shopping", amount: 89.99, category: "Shopping" },
  { id: "5", date: "2026-03-17", name: "Clothing Store", amount: 125.00, category: "Shopping" },
  { id: "6", date: "2026-03-19", name: "Cinema Tickets", amount: 24.00, category: "Entertainment" },
  { id: "7", date: "2026-03-16", name: "Concert", amount: 75.00, category: "Entertainment" },
  { id: "8", date: "2026-03-18", name: "Drinks with Friends", amount: 42.50, category: "Social" },
  { id: "9", date: "2026-03-15", name: "Dinner Party", amount: 65.00, category: "Social" },
  { id: "10", date: "2026-03-01", name: "Netflix", amount: 12.99, category: "Subscriptions" },
  { id: "11", date: "2026-03-01", name: "Spotify", amount: 9.99, category: "Subscriptions" },
  { id: "12", date: "2026-03-20", name: "Taxi", amount: 15.00, category: "Misc" },
  { id: "13", date: "2026-03-17", name: "Gift", amount: 30.00, category: "Misc" },
];

export const mockBudgets: Budget[] = [
  {
    id: "1",
    name: "Holiday Fund",
    amount: 2000,
    deadline: "2026-08-15",
    purpose: "Summer vacation to Spain. Planning to visit Barcelona and Madrid, including flights, accommodation, and spending money.",
    createdAt: "2026-01-10",
  },
  {
    id: "2",
    name: "New Laptop",
    amount: 1500,
    deadline: "2026-06-01",
    purpose: "Saving for a new MacBook Pro for work and personal projects.",
    createdAt: "2026-02-05",
  },
  {
    id: "3",
    name: "Emergency Fund",
    amount: 5000,
    deadline: "2026-12-31",
    purpose: "Building a safety net for unexpected expenses and emergencies.",
    createdAt: "2026-01-01",
  },
  {
    id: "4",
    name: "Birthday Gift",
    amount: 300,
    deadline: "2026-04-20",
    purpose: "Special gift for partner's birthday celebration.",
    createdAt: "2026-03-01",
  },
];
