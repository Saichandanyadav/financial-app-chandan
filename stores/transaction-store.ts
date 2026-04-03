import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Transaction, TransactionCategory, TransactionType } from "@/types/types";
import { mockTransactions } from "@/lib/mock-data";

type Role = "admin" | "viewer";

interface TransactionState {
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  role: Role;
  filters: {
    dateRange: [string, string] | null;
    category: TransactionCategory | null;
    type: TransactionType | null;
  };
  searchQuery: string;
  totalIncome: number;
  totalExpenses: number;
  totalBalance: number;
  setRole: (role: Role) => void;
  setFilters: (filters: Partial<TransactionState["filters"]>) => void;
  setSearchQuery: (query: string) => void;
  applyFilters: () => void;
  addTransaction: (tx: Omit<Transaction, "id" | "isMock">) => void;
  editTransaction: (id: string, data: Partial<Omit<Transaction, "id">>) => void;
  deleteTransaction: (id: string) => void;
}

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      filteredTransactions: [],
      role: "admin",
      filters: { dateRange: null, category: null, type: null },
      searchQuery: "",
      totalIncome: 0,
      totalExpenses: 0,
      totalBalance: 0,

      setRole: (role) => set({ role }),
      setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
      setSearchQuery: (query) => set({ searchQuery: query }),

      applyFilters: () => {
        const { filters, searchQuery, transactions } = get();
        
        let filtered = transactions.filter((tx) => {
          const matchesQuery = !searchQuery.trim() || tx.description.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesCat = !filters.category || tx.category === filters.category;
          const matchesType = !filters.type || tx.type === filters.type;
          
          let matchesDate = true;
          if (filters.dateRange && filters.dateRange[0] && filters.dateRange[1]) {
            matchesDate = tx.date >= filters.dateRange[0] && tx.date <= filters.dateRange[1];
          }
          
          return matchesQuery && matchesCat && matchesType && matchesDate;
        });

        filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        const income = filtered.reduce((acc, tx) => tx.type === "income" ? acc + tx.amount : acc, 0);
        const expense = filtered.reduce((acc, tx) => tx.type === "expense" ? acc + tx.amount : acc, 0);

        set({ filteredTransactions: filtered, totalIncome: income, totalExpenses: expense, totalBalance: income - expense });
      },

      addTransaction: (tx) => {
        const newTx = { ...tx, id: `tx-${Date.now()}`, isMock: false };
        set((state) => ({ transactions: [newTx, ...state.transactions] }));
        get().applyFilters();
      },

      editTransaction: (id, data) => {
        set((state) => ({
          transactions: state.transactions.map((tx) => tx.id === id ? { ...tx, ...data } : tx)
        }));
        get().applyFilters();
      },

      deleteTransaction: (id) => {
        set((state) => ({ transactions: state.transactions.filter((tx) => tx.id !== id) }));
        get().applyFilters();
      },
    }),
    { name: "finance-store", storage: createJSONStorage(() => localStorage) }
  )
);