// types/types.ts
export type TransactionType = "income" | "expense";

export type TransactionCategory =
  | "salary"
  | "side income"
  | "food"
  | "rent"
  | "transport"
  | "entertainment"
  | "utilities"
  | "shopping"
  | "other";

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
  description: string;
  isMock: boolean; // true = from mock data, false = user-added
}