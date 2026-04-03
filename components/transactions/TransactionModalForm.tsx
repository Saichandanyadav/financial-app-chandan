"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { useUIStore } from "@/stores/ui-store";
import { TransactionType, TransactionCategory } from "@/types/types";

const categories = ["salary", "side income", "food", "rent", "transport", "entertainment", "utilities", "shopping", "other"] as const;
const types = ["income", "expense"] as const;

export default function TransactionModalForm() {
  const { modal, closeModal, addToast } = useUIStore();
  const { transactions, addTransaction, editTransaction, applyFilters } = useTransactionStore();

  const isEdit = modal.open && modal.type === "edit-transaction";
  const transaction = isEdit
    ? transactions.find((t) => t.id === modal.transactionId)
    : null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const payload = {
      date: data.get("date") as string,
      amount: Number(data.get("amount")),
      category: data.get("category") as TransactionCategory,
      type: data.get("type") as TransactionType,
      description: data.get("description") as string,
    };

    if (isEdit && modal.transactionId) {
      editTransaction(modal.transactionId, payload);
      addToast("Transaction updated successfully", "success");
    } else {
      addTransaction(payload);
      addToast("Transaction added successfully", "success");
    }

    applyFilters();
    closeModal();
  };

  return (
    <form id="modal-form" onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
            Date
          </label>
          <input
            type="date"
            name="date"
            defaultValue={transaction?.date || new Date().toISOString().split("T")[0]}
            required
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
            Amount
          </label>
          <input
            type="number"
            name="amount"
            step="0.01"
            defaultValue={transaction?.amount}
            placeholder="0.00"
            required
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
            Type
          </label>
          <select
            name="type"
            defaultValue={transaction?.type || "expense"}
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none appearance-none"
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
            Category
          </label>
          <select
            name="category"
            defaultValue={transaction?.category || "food"}
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none appearance-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
          Description
        </label>
        <input
          type="text"
          name="description"
          defaultValue={transaction?.description}
          placeholder="What was this for?"
          required
          className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none"
        />
      </div>
    </form>
  );
}