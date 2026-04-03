"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { useTransactionStore } from "@/stores/transaction-store";

export default function OverviewCharts() {
  const { filteredTransactions } = useTransactionStore();

  const monthlyData = Object.entries(
    filteredTransactions.reduce((acc, tx) => {
      const month = tx.date.slice(0, 7);
      if (!acc[month]) acc[month] = { income: 0, expense: 0 };
      tx.type === "income" ? (acc[month].income += tx.amount) : (acc[month].expense += tx.amount);
      return acc;
    }, {} as Record<string, { income: number; expense: number }>)
  ).map(([month, data]) => ({ month, ...data })).sort((a, b) => a.month.localeCompare(b.month));

  const categoryData = Object.entries(
    filteredTransactions
      .filter((tx) => tx.type === "expense")
      .reduce((acc, tx) => {
        acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
        return acc;
      }, {} as Record<string, number>)
  ).map(([category, value]) => ({ category, value }));

  const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#06b6d4", "#f43f5e", "#14b8a6", "#71717a"];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-6">Money Timeline</h3>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <XAxis dataKey="month" hide />
              <Tooltip
                contentStyle={{
                  borderRadius: "16px",
                  border: "none",
                  boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="income"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.1}
                strokeWidth={3}
              />
              <Area
                type="monotone"
                dataKey="expense"
                stroke="#ef4444"
                fill="none"
                strokeWidth={3}
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-4 mt-2 justify-center text-[10px] font-bold uppercase text-slate-400">
          <span className="flex items-center gap-1">
            <span className="w-3 h-0.5 bg-blue-500"></span> Earnings
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-0.5 bg-red-400"></span> Spent
          </span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col">
        <h3 className="font-bold text-slate-800 mb-2">Where it goes</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                nameKey="category"
                cornerRadius={6}
              >
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: "12px", border: "none", fontSize: "12px", fontWeight: "bold" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex-1 overflow-y-auto max-h-40 custom-scrollbar pr-2 mt-4">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {categoryData.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-[10px] font-bold text-slate-500 capitalize">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: COLORS[i % COLORS.length] }}
                ></span>
                <span className="truncate">{item.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}