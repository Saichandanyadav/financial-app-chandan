"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { Transaction } from "@/types/types";
import { useState, useEffect, useMemo } from "react";
import Button from "@/components/ui/Button";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { LuTrendingUp, LuTrendingDown, LuLayoutDashboard, LuCalendar, LuRefreshCcw } from "react-icons/lu";

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const groupByMonth = (txs: Transaction[]) => {
  const months: Record<string, { income: number; expense: number }> = {};
  txs.forEach((tx) => {
    const month = tx.date.slice(0, 7);
    if (!months[month]) months[month] = { income: 0, expense: 0 };
    tx.type === "income" ? (months[month].income += tx.amount) : (months[month].expense += tx.amount);
  });
  return months;
};

const groupByYear = (txs: Transaction[]) => {
  const years: Record<string, { income: number; expense: number }> = {};
  txs.forEach((tx) => {
    const year = tx.date.slice(0, 4);
    if (!years[year]) years[year] = { income: 0, expense: 0 };
    tx.type === "income" ? (years[year].income += tx.amount) : (years[year].expense += tx.amount);
  });
  return years;
};

type RangeType = "month" | "year";

export default function ReportsPage() {
  const { transactions, setFilters, applyFilters } = useTransactionStore();
  const [range, setRange] = useState<RangeType>("month");
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);

  useEffect(() => {
    if (range === "month") {
      const from = `${year}-${String(month).padStart(2, "0")}-01`;
      const to = new Date(year, month, 0).toISOString().slice(0, 10);
      setFilters({ dateRange: [from, to] });
    } else {
      setFilters({ dateRange: null });
    }
    applyFilters();
  }, [range, year, month, setFilters, applyFilters]);

  const resetFilters = () => {
    setRange("month");
    setYear(new Date().getFullYear());
    setMonth(new Date().getMonth() + 1);
    setFilters({ dateRange: null });
    applyFilters();
  };

  const chartData = useMemo(() => {
    const monthsData = groupByMonth(transactions);
    const yearsData = groupByYear(transactions);

    const data = range === "month"
      ? Object.entries(monthsData)
          .filter(([m]) => {
            const [mY, mM] = m.split("-").map(Number);
            return mY === year && mM === month;
          })
          .map(([label, sums]) => ({ label, ...sums }))
      : Object.entries(yearsData)
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([label, sums]) => ({ label, ...sums }));
          
    return data;
  }, [transactions, range, year, month]);

  const stats = useMemo(() => {
    const totalIncome = chartData.reduce((acc, curr) => acc + curr.income, 0);
    const totalExpense = chartData.reduce((acc, curr) => acc + curr.expense, 0);
    const savings = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? Math.round((savings / totalIncome) * 100) : 0;
    return { totalIncome, totalExpense, savings, savingsRate };
  }, [chartData]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2 tracking-tight">
            <LuLayoutDashboard className="text-blue-600" /> Money Summary
          </h1>
          <p className="text-slate-500 text-sm sm:text-base font-medium mt-1">See how much you earned and spent.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-2.5 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative">
              <select
                value={range}
                onChange={(e) => setRange(e.target.value as RangeType)}
                className="bg-slate-50 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-2xl appearance-none focus:outline-none cursor-pointer border border-slate-100 text-slate-600"
              >
                <option value="month">Monthly</option>
                <option value="year">Yearly</option>
              </select>
            </div>

            {range === "month" && (
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="bg-slate-50 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-2xl appearance-none focus:outline-none cursor-pointer border border-slate-100 text-slate-600"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    {new Date(0, m - 1).toLocaleString("en", { month: "short" })}
                  </option>
                ))}
              </select>
            )}

            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="bg-slate-50 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-2xl appearance-none focus:outline-none cursor-pointer border border-slate-100 text-slate-600 sm:w-24"
            >
              {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <button 
            onClick={resetFilters} 
            className="w-full sm:w-auto flex items-center justify-center bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest active:scale-95 transition-all"
          >
            <LuRefreshCcw className="mr-2 size-4" /> Reset
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
              <LuTrendingUp className="size-5" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Income</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900">{formatCurrency(stats.totalIncome)}</h3>
        </div>

        <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-rose-50 rounded-xl text-rose-600">
              <LuTrendingDown className="size-5" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Expense</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900">{formatCurrency(stats.totalExpense)}</h3>
        </div>

        <div className="bg-slate-900 rounded-[2rem] p-6 shadow-xl sm:col-span-1 col-span-1 border border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Net Balance</span>
            <span className="text-[9px] px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 font-black uppercase tracking-tighter">
              {stats.savingsRate}% Saved
            </span>
          </div>
          <h3 className="text-2xl font-black text-white">{formatCurrency(stats.savings)}</h3>
        </div>
      </section>

      <section className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-black text-slate-900 tracking-tight">Income vs Expense</h2>
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-slate-400 tracking-widest">
              <span className="size-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-200" /> Income
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-slate-400 tracking-widest">
              <span className="size-2 rounded-full bg-rose-500 shadow-sm shadow-rose-200" /> Expense
            </div>
          </div>
        </div>
        
        <div className="p-4 sm:p-8">
          {chartData.length === 0 ? (
            <div className="py-20 text-center bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-100 mx-4">
              <p className="text-slate-400 font-bold">No records found for this period.</p>
            </div>
          ) : (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                  <XAxis 
                    dataKey="label" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} 
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ 
                      borderRadius: '20px', 
                      border: '1px solid #f1f5f9', 
                      boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)',
                      padding: '12px'
                    }}
                  />
                  <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} barSize={range === 'month' ? 40 : 20} />
                  <Bar dataKey="expense" fill="#f43f5e" radius={[6, 6, 0, 0]} barSize={range === 'month' ? 40 : 20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}