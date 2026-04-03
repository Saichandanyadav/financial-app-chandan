"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { useState } from "react";
import { LuPlus, LuTarget, LuTrendingUp, LuPartyPopper } from "react-icons/lu";
import Modal from "@/components/ui/Modal";

type Goal = {
  id: string;
  title: string;
  target: number;
  saved: number;
};

const defaultGoals: Goal[] = [
  { id: "g1", title: "Emergency Fund", target: 200000, saved: 75000 },
  { id: "g2", title: "Family Trip", target: 80000, saved: 25000 },
  { id: "g3", title: "Home Down Payment", target: 500000, saved: 50000 },
];

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function GoalsPage() {
  const { totalBalance } = useTransactionStore();
  const [goals, setGoals] = useState<Goal[]>(defaultGoals);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: "", target: "" });

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const targetNum = Number(newGoal.target);
    if (!newGoal.title || isNaN(targetNum) || targetNum <= 0) return;

    setGoals((g) => [
      ...g,
      { id: `goal-${Date.now()}`, title: newGoal.title, target: targetNum, saved: 0 },
    ]);
    setNewGoal({ title: "", target: "" });
    setIsModalOpen(false);
  };

  const handleSaveInto = (id: string, amount: number) => {
    setGoals((g) =>
      g.map((goal) =>
        goal.id === id
          ? { ...goal, saved: Math.min(goal.target, goal.saved + amount) }
          : goal
      )
    );
  };

  const totalSavedAcrossGoals = goals.reduce((s, g) => s + g.saved, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My Savings Goals</h1>
          <p className="text-slate-500 text-sm mt-1">Keep track of money you are setting aside for the future.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-100 sm:py-3"
        >
          <LuPlus className="size-5" />
          Add New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {goals.map((goal) => {
          const percent = Math.min(100, Math.round((goal.saved / goal.target) * 100));
          const isCompleted = percent === 100;

          return (
            <div
              key={goal.id}
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm transition-all relative"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`size-12 rounded-2xl flex items-center justify-center ${isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                  {isCompleted ? <LuPartyPopper className="size-6" /> : <LuTarget className="size-6" />}
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Progress</p>
                  <p className={`text-xl font-bold ${isCompleted ? 'text-emerald-600' : 'text-slate-900'}`}>{percent}%</p>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-800 mb-1">{goal.title}</h3>
              
              <div className="flex items-center gap-1 mb-4">
                <span className="text-base font-bold text-slate-900">{formatINR(goal.saved)}</span>
                <span className="text-xs text-slate-400">saved of {formatINR(goal.target)}</span>
              </div>

              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden mb-6">
                <div
                  className={`h-full transition-all duration-700 ${
                    isCompleted ? 'bg-emerald-500' : 'bg-blue-600'
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>

              {!isCompleted && (
                <div className="grid grid-cols-3 gap-2">
                  {[1000, 5000, 10000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => handleSaveInto(goal.id, amt)}
                      className="py-2.5 text-xs font-bold bg-slate-50 text-slate-600 rounded-xl hover:bg-blue-600 hover:text-white transition-colors active:bg-blue-700"
                    >
                      +{amt / 1000}K
                    </button>
                  ))}
                </div>
              )}
              {isCompleted && (
                <div className="py-2 text-center text-emerald-600 font-bold text-sm bg-emerald-50 rounded-xl">
                  Goal Reached! 🎉
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 rounded-[2rem] p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 bg-blue-500 rounded-xl flex items-center justify-center text-white">
                <LuTrendingUp className="size-6" />
              </div>
              <h2 className="text-xl font-bold text-white">Savings Summary</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              You have <span className="text-white font-bold">{goals.length} goals</span> in progress. 
              Keep saving small amounts regularly to reach your targets faster!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white/10 border border-white/10 p-5 rounded-2xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Money Saved</p>
              <p className="text-2xl font-bold text-white">{formatINR(totalSavedAcrossGoals)}</p>
            </div>
            <div className="bg-white/10 border border-white/10 p-5 rounded-2xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Left in Wallet</p>
              <p className="text-2xl font-bold text-blue-400">{formatINR(totalBalance)}</p>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <Modal title="Create New Goal" onClose={() => setIsModalOpen(false)}>
          <form id="modal-form" onSubmit={handleAddGoal} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Goal Name</label>
              <input
                autoFocus
                type="text"
                placeholder="e.g. New Laptop"
                className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none ring-2 ring-transparent focus:ring-blue-600 transition-all"
                value={newGoal.title}
                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Target Amount (₹)</label>
              <input
                type="number"
                placeholder="0"
                className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none ring-2 ring-transparent focus:ring-blue-600 transition-all"
                value={newGoal.target}
                onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
              />
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}