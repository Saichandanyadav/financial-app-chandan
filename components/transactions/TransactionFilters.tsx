"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { useState } from "react";
import DateRangePicker from "@/components/ui/DateRangePicker";
import { LuSearch, LuFilter, LuX, LuChevronDown, LuChevronUp } from "react-icons/lu";

const categories = ["salary", "side income", "food", "rent", "transport", "entertainment", "utilities", "shopping", "other"] as const;
const types = ["income", "expense"] as const;

type TransactionCategory = typeof categories[number];
type TransactionType = typeof types[number];

export default function TransactionFilters() {
  const { filters, searchQuery, setFilters, setSearchQuery, applyFilters } = useTransactionStore();
  const [isApplying, setIsApplying] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const handleApply = () => {
    setIsApplying(true);
    setTimeout(() => {
      applyFilters();
      setIsApplying(false);
    }, 200);
  };

  const handleReset = () => {
    setFilters({ dateRange: null, category: null, type: null });
    setSearchQuery("");
    applyFilters();
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-medium outline-none"
          />
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-2xl font-bold text-sm transition-all whitespace-nowrap ${
            showFilters ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <LuFilter className="size-5" />
          <span className="hidden sm:inline">Filters</span>
          {showFilters ? <LuChevronUp className="size-4" /> : <LuChevronDown className="size-4" />}
        </button>
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-4 border-t border-slate-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="md:col-span-5">
            <DateRangePicker
              from={filters.dateRange?.[0] || ""}
              to={filters.dateRange?.[1] || ""}
              onFromChange={(val) =>
                setFilters({ dateRange: val ? [val, filters.dateRange?.[1] || ""] : null })
              }
              onToChange={(val) =>
                setFilters({ dateRange: val ? [filters.dateRange?.[0] || "", val] : null })
              }
              className="py-3"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={filters.category || ""}
              onChange={(e) =>
                setFilters({
                  category: (e.target.value || null) as TransactionCategory | null,
                })
              }
              className="w-full py-4 px-4 bg-slate-50 border-none rounded-2xl text-xs font-black uppercase outline-none appearance-none"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={filters.type || ""}
              onChange={(e) =>
                setFilters({
                  type: (e.target.value || null) as TransactionType | null,
                })
              }
              className="w-full py-4 px-4 bg-slate-50 border-none rounded-2xl text-xs font-black uppercase outline-none appearance-none"
            >
              <option value="">All Types</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex gap-2">
            <button
              onClick={handleApply}
              disabled={isApplying}
              className="flex-1 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black uppercase text-[10px] tracking-widest hover:bg-slate-800 transition-colors py-3"
            >
              Apply
            </button>

            <button
              onClick={handleReset}
              className="px-4 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center hover:bg-slate-200 transition-colors py-3"
            >
              <LuX className="size-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}