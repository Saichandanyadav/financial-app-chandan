"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { useUIStore } from "@/stores/ui-store";
import { useState, useRef, useEffect } from "react";
import { format } from "date-fns";
import { LuTrash2, LuChevronLeft, LuChevronRight, LuPencil, LuEllipsisVertical } from "react-icons/lu";

const ITEMS_PER_PAGE = 8;

export default function TransactionsTable() {
  const { filteredTransactions, role } = useTransactionStore();
  const { openModal } = useUIStore();
  const [page, setPage] = useState(1);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (filteredTransactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[3rem] border border-slate-100 shadow-sm">
        <div className="text-5xl mb-4">📂</div>
        <h3 className="text-slate-900 font-black text-xl">No transactions found</h3>
        <p className="text-slate-400 font-medium mt-2">
          Adjust your filters or add a new entry to get started.
        </p>
      </div>
    );
  }

  const sortedData = [...filteredTransactions].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalPages = Math.ceil(sortedData.length / ITEMS_PER_PAGE);
  const current = sortedData.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

  const ActionMenu = ({ txId }: { txId: string }) => (
    <div className="relative">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setActiveMenu(activeMenu === txId ? null : txId);
        }}
        className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
      >
        <LuEllipsisVertical className="size-5" />
      </button>

      {activeMenu === txId && (
        <div
          ref={menuRef}
          className="absolute right-0 top-10 w-40 bg-white rounded-2xl shadow-xl border border-slate-100 z-[100] py-2 animate-in fade-in zoom-in-95 duration-150"
        >
          <button
            onClick={() => { openModal("edit-transaction", txId); setActiveMenu(null); }}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
          >
            <LuPencil className="size-4" />
            Edit Entry
          </button>
          <button
            onClick={() => { openModal("delete-confirmation" as const, txId); setActiveMenu(null); }}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-rose-500 hover:bg-rose-50 transition-colors"
          >
            <LuTrash2 className="size-4" />
            Delete
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="sm:hidden space-y-4">
        {current.map((tx) => (
          <div
            key={tx.id}
            className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm space-y-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold text-slate-900">{tx.description}</p>
                <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                  {format(new Date(tx.date), "dd MMM yyyy")}
                </p>
              </div>
              {role === "admin" && !tx.isMock && <ActionMenu txId={tx.id} />}
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-[9px] font-black bg-slate-100 px-3 py-1 rounded-lg uppercase text-slate-500 tracking-widest">
                {tx.category}
              </span>
              <p
                className={`text-base font-black ${tx.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}
              >
                {tx.type === 'income' ? '+' : '-'} {formatCurrency(tx.amount)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden sm:block bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-visible">
        <table className="w-full">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">
                Details
              </th>
              <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">
                Category
              </th>
              <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">
                Amount
              </th>
              <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-slate-400 w-20">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {current.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-5">
                  <p className="font-bold text-slate-900">{tx.description}</p>
                  <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                    {format(new Date(tx.date), "dd MMM yyyy")}
                  </p>
                </td>
                <td className="px-8 py-5">
                  <span className="text-[10px] font-black bg-slate-100 px-3 py-1 rounded-xl uppercase text-slate-500 tracking-wider">
                    {tx.category}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <p
                    className={`text-sm font-black ${tx.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}
                  >
                    {tx.type === 'income' ? '+' : '-'} {formatCurrency(tx.amount)}
                  </p>
                </td>
                <td className="px-8 py-5 text-right">
                  {role === "admin" && !tx.isMock && <ActionMenu txId={tx.id} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Page {page} / {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="p-4 bg-white border border-slate-100 rounded-[1.2rem] shadow-sm disabled:opacity-30 active:scale-95 transition-transform"
            >
              <LuChevronLeft className="size-5" />
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="p-4 bg-white border border-slate-100 rounded-[1.2rem] shadow-sm disabled:opacity-30 active:scale-95 transition-transform"
            >
              <LuChevronRight className="size-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}