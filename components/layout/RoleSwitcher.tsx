"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { useUIStore } from "@/stores/ui-store";
import { useState } from "react";
import { LuShieldCheck, LuUser } from "react-icons/lu";

export default function RoleSwitcher() {
  const [loading, setLoading] = useState(false);
  const { role, setRole } = useTransactionStore();
  const { addToast } = useUIStore();

  const handleSwitch = (newRole: "admin" | "viewer") => {
    setLoading(true);
    setTimeout(() => {
      setRole(newRole);
      addToast(
        `Switched to ${newRole.toUpperCase()} Mode`,
        "info"
      );
      setLoading(false);
    }, 400);
  };

  return (
    <div className="inline-flex p-1 bg-slate-100 rounded-2xl border border-slate-200">
      <button
        onClick={() => handleSwitch("viewer")}
        disabled={role === "viewer" || loading}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
          role === "viewer"
            ? "bg-white text-blue-600 shadow-sm"
            : "text-slate-500 hover:text-slate-900"
        }`}
      >
        <LuUser className="size-3.5" />
        VIEWER
      </button>
      <button
        onClick={() => handleSwitch("admin")}
        disabled={role === "admin" || loading}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
          role === "admin"
            ? "bg-white text-emerald-600 shadow-sm"
            : "text-slate-500 hover:text-slate-900"
        }`}
      >
        <LuShieldCheck className="size-3.5" />
        ADMIN
      </button>
    </div>
  );
}