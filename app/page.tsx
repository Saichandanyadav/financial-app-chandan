"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { useState, useEffect } from "react";
import SummaryCard from "@/components/dashboard/SummaryCard";
import OverviewCharts from "@/components/dashboard/OverviewCharts";
import DateRangePicker from "@/components/ui/DateRangePicker";
import { LuRefreshCcw } from "react-icons/lu";

const getMonthRange = (year: number, month: number): [string, string] => {
  const start = `${year}-${String(month + 1).padStart(2, "0")}-01`;
  const lastDay = new Date(year, month + 1, 0).getDate();
  const end = `${year}-${String(month + 1).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
  return [start, end];
};

export default function DashboardPage() {
  const { totalIncome, totalExpenses, totalBalance, filteredTransactions, setFilters, applyFilters } = useTransactionStore();
  
  const now = new Date();
  const currentMonthRange = getMonthRange(now.getFullYear(), now.getMonth());
  
  const [from, setFrom] = useState<string>(currentMonthRange[0]);
  const [to, setTo] = useState<string>(currentMonthRange[1]);

  useEffect(() => {
    setFilters({ dateRange: currentMonthRange });
    applyFilters();
  }, []);

  const applyDateRange = () => {
    setFilters({ dateRange: from && to ? [from, to] : null });
    applyFilters();
  };

  const resetToMonth = () => {
    setFrom(currentMonthRange[0]);
    setTo(currentMonthRange[1]);
    setFilters({ dateRange: currentMonthRange });
    applyFilters();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-8 pb-20 overflow-x-hidden">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">My Money</h1>
          <p className="text-slate-500 text-sm mt-1 sm:text-base font-medium">See how much you earned and spent.</p>
        </div>

        <div className="bg-white p-3 rounded-[2rem] border border-slate-100 shadow-sm flex items-center">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <DateRangePicker 
              from={from} 
              to={to} 
              onFromChange={setFrom} 
              onToChange={setTo} 
              className="w-full sm:w-auto"
            />
            
            <div className="flex gap-2 w-full sm:w-auto">
              <button 
                onClick={applyDateRange} 
                className="flex-1 sm:flex-none bg-blue-600 text-white px-6 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-blue-100 hover:bg-blue-700"
              >
                Check
              </button>
              <button 
                onClick={resetToMonth} 
                className="p-2.5 text-slate-400 bg-slate-50 rounded-2xl active:bg-slate-100 border border-slate-100 transition-colors"
              >
                <LuRefreshCcw className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative -mx-4 px-4 overflow-hidden sm:mx-0 sm:px-0">
        <div className="flex overflow-x-auto pb-4 gap-4 snap-x snap-mandatory scrollbar-hide sm:grid sm:grid-cols-3 sm:overflow-visible">
          <SummaryCard title="In My Wallet" value={totalBalance} type="balance" />
          <SummaryCard title="Total Earnings" value={totalIncome} type="income" />
          <SummaryCard title="Total Spent" value={totalExpenses} type="expense" />
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-200">
          <div className="text-4xl mb-4">🏜️</div>
          <h3 className="text-slate-900 font-bold">No entries found</h3>
          <p className="text-slate-400 text-sm mt-1 font-medium">Try picking different dates.</p>
        </div>
      ) : (
        <OverviewCharts />
      )}
    </div>
  );
}