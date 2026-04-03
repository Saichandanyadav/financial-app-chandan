"use client";

import { useTransactionStore } from "@/stores/transaction-store";
import { useState } from "react";
import { LuMenu, LuX, LuShieldCheck, LuUser } from "react-icons/lu";
import Link from "next/link";
import RoleSwitcher from "./RoleSwitcher";

export default function Header() {
  const { role } = useTransactionStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { title: "Dashboard", href: "/" },
    { title: "Transactions", href: "/transactions" },
    { title: "Insights", href: "/insights" },
    { title: "Goals", href: "/goals" },
    { title: "Reports", href: "/reports" },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <LuMenu className="size-6 text-slate-600" />
            </button>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              Chandan<span className="text-blue-600">Finance</span>
            </h1>
          </div>

          <div className="hidden md:block">
            <RoleSwitcher />
          </div>

          <div className="md:hidden flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-full border border-slate-100">
             {role === "admin" ? <LuShieldCheck className="text-emerald-500" /> : <LuUser className="text-blue-500" />}
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{role}</span>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsSidebarOpen(false)}
      >
        <div
          className={`w-72 bg-white h-full shadow-2xl transition-transform duration-300 ease-out p-6 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-xl font-black text-slate-900">Menu</h2>
            <button onClick={() => setIsSidebarOpen(false)}>
              <LuX className="size-6 text-slate-400" />
            </button>
          </div>

          <nav className="space-y-2 mb-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className="flex items-center px-4 py-3.5 text-sm font-bold rounded-2xl text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-all"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-slate-100">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Account Mode</p>
            <RoleSwitcher />
          </div>
        </div>
      </div>
    </>
  );
}