"use client";

import { useEffect } from "react";
import TransactionsTable from "@/components/transactions/TransactionsTable";
import TransactionFilters from "@/components/transactions/TransactionFilters";
import { useUIStore } from "@/stores/ui-store";
import { useTransactionStore } from "@/stores/transaction-store";
import { LuPlus } from "react-icons/lu";

export default function TransactionsPage() {
  const { openModal } = useUIStore();
  const { role, setFilters, applyFilters, setSearchQuery } = useTransactionStore();

  useEffect(() => {
    setFilters({ dateRange: null, category: null, type: null });
    setSearchQuery("");
    applyFilters();
  }, [setFilters, applyFilters, setSearchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-8 pb-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">History</h1>
          <p className="text-slate-500 font-medium mt-1 text-sm sm:text-base">
            Check all your past earnings and spendings in one place.
          </p>
        </div>

        {role === "admin" && (
          <button
            onClick={() => openModal("add-transaction")}
            className="flex items-center justify-center gap-3 bg-blue-600 text-white w-full md:w-auto px-8 py-4 rounded-[1.5rem] font-black uppercase tracking-widest text-sm hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-100"
          >
            <LuPlus className="size-5 stroke-[3]" />
            Add New Entry
          </button>
        )}
      </div>

      <div className="space-y-6">
        <TransactionFilters />
        <TransactionsTable />
      </div>
    </div>
  );
}