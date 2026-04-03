"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { Transaction } from "@/types/types";
import { useState, useMemo } from "react";
import { LuTrophy, LuLightbulb, LuTrendingUp, LuTrendingDown, LuCalendar } from "react-icons/lu";

const getHighestSpendingCategory = (txs: Transaction[]) => {
  const exp = txs.filter((tx) => tx.type === "expense");
  const catMap: Record<string, number> = {};
  exp.forEach((tx) => (catMap[tx.category] = (catMap[tx.category] || 0) + tx.amount));
  const entries = Object.entries(catMap);
  if (entries.length === 0) return null;
  const sorted = entries.sort((a, b) => b[1] - a[1]);
  return { category: sorted[0][0] as Transaction["category"], amount: sorted[0][1] };
};

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

export default function InsightsPage() {
  const { transactions, totalBalance } = useTransactionStore();

  const now = new Date();
  const thisMonth = now.getMonth() + 1;
  const thisYear = now.getFullYear();

  const [selectedMonth, setSelectedMonth] = useState(thisMonth);
  const [selectedYear, setSelectedYear] = useState(thisYear);

  const resetFilters = () => {
    setSelectedMonth(thisMonth);
    setSelectedYear(thisYear);
  };

  const { currIncome, currExp, net, savingsRate, highestCat } = useMemo(() => {
    const monthStr = `${selectedYear}-${String(selectedMonth).padStart(2, "0")}`;
    const filtered = transactions.filter((tx) => tx.date.startsWith(monthStr));

    const income = filtered.filter((tx) => tx.type === "income").reduce((s, tx) => s + tx.amount, 0);
    const expense = filtered.filter((tx) => tx.type === "expense").reduce((s, tx) => s + tx.amount, 0);
    const netVal = income - expense;
    const rate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;
    const high = getHighestSpendingCategory(filtered);

    return { currIncome: income, currExp: expense, net: netVal, savingsRate: rate, highestCat: high };
  }, [transactions, selectedMonth, selectedYear]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 sm:space-y-10 pb-24">
      <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Money Tips</h1>
          <p className="text-slate-500 font-medium text-sm">Easy ways to track your cash.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <LuCalendar className="text-slate-400 size-4" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="bg-transparent font-bold text-sm focus:outline-none cursor-pointer"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>
                  {new Date(0, m - 1).toLocaleString("en", { month: "long" })}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center px-4 py-2.5 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="bg-transparent font-bold text-sm focus:outline-none cursor-pointer"
            >
              {[2024, 2025, 2026].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={resetFilters}
            className="px-4 py-2.5 text-sm font-bold text-slate-600 border border-slate-200 rounded-2xl bg-white shadow-sm hover:text-slate-800 transition-colors"
          >
            Reset
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-lg relative">
          <div className="size-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-4">
            <LuTrophy className="size-6" />
          </div>
          <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">
            Top Expense
          </h3>
          {highestCat ? (
            <>
              <p className="text-2xl font-black text-slate-900 capitalize leading-tight">
                {highestCat.category}
              </p>
              <p className="text-rose-500 font-bold">{formatINR(highestCat.amount)}</p>
            </>
          ) : (
            <p className="text-slate-400 text-sm italic">No data yet.</p>
          )}
        </div>

        <div className="md:col-span-2 bg-slate-900 rounded-[2rem] p-6 shadow-xl text-white space-y-6">
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-blue-400 text-[10px] font-black uppercase tracking-widest mb-1">
                Monthly Saving
              </h3>
              <p className="text-5xl font-black">{savingsRate}%</p>
            </div>

            <div
              className={`inline-flex px-4 py-2 rounded-xl w-fit ${
                net >= 0 ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
              }`}
            >
              <p className="text-sm font-bold">
                {net >= 0 ? "Cash Left: " : "Overspent: "} {formatINR(Math.abs(net))}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                <span>Earned</span>
                <span className="text-emerald-400">{formatINR(currIncome)}</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-full" />
              </div>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                <span>Spent</span>
                <span className="text-rose-400">{formatINR(currExp)}</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-rose-500"
                  style={{
                    width: currIncome > 0 ? `${Math.min((currExp / currIncome) * 100, 100)}%` : "0%",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-[2rem] border border-slate-100 shadow-lg p-6 space-y-8">
        <div className="flex items-center gap-3">
          <div className="size-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md">
            <LuLightbulb className="size-5" />
          </div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Financial Health</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="size-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                <LuTrendingUp className="text-emerald-500 size-6" />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  Total Savings
                </p>
                <p className="text-xl font-black text-slate-900">{formatINR(totalBalance)}</p>
              </div>
            </div>

            {highestCat && (
              <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="size-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                  <LuTrendingDown className="text-amber-500 size-6" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    Mostly Spent On
                  </p>
                  <p className="text-xl font-black text-slate-900 capitalize">{highestCat.category}</p>
                </div>
              </div>
            )}
          </div>

          <div
            className={`p-6 rounded-2xl border flex flex-col justify-center ${
              net >= 0 ? "bg-emerald-50 border-emerald-100" : "bg-rose-50 border-rose-100"
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">{net >= 0 ? "🎉" : "⚠️"}</span>
              <h4
                className={`font-black uppercase text-sm ${
                  net >= 0 ? "text-emerald-800" : "text-rose-800"
                }`}
              >
                {net >= 0 ? "Great Month!" : "Spend Alert!"}
              </h4>
            </div>
            <p
              className={`text-sm font-medium leading-relaxed ${
                net >= 0 ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {net >= 0
                ? "You earned more than you spent. Good job! Try to save this extra cash for later."
                : "You spent more than you earned this month. Check your bills and try to save a bit more next time."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}