"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTransactionStore } from "@/stores/transaction-store";
import { 
  LuLayoutDashboard, 
  LuArrowLeftRight, 
  LuLightbulb, 
  LuTarget, 
  LuChartBar,
  LuChevronLeft,
  LuChevronRight
} from "react-icons/lu";

const navItems = [
  { title: "Dashboard", href: "/", icon: <LuLayoutDashboard /> },
  { title: "Transactions", href: "/transactions", icon: <LuArrowLeftRight /> },
  { title: "Insights", href: "/insights", icon: <LuLightbulb /> },
  { title: "Goals", href: "/goals", icon: <LuTarget /> },
  { title: "Reports", href: "/reports", icon: <LuChartBar /> },
];

export default function Sidebar() {
  const { role } = useTransactionStore();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`hidden md:flex flex-col bg-white border-r border-slate-100 h-screen sticky top-0 transition-all duration-300 ease-in-out ${isCollapsed ? "w-24" : "w-72"}`}>
      <div className={`p-6 flex flex-col flex-1 ${isCollapsed ? "items-center" : ""}`}>
        <div className={`flex items-center justify-between mb-10 w-full ${isCollapsed ? "flex-col gap-4" : ""}`}>
          {!isCollapsed && (
            <div>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1">Navigation</p>
              <div className="h-1 w-8 bg-blue-600 rounded-full" />
            </div>
          )}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-100"
          >
            {isCollapsed ? <LuChevronRight size={20} /> : <LuChevronLeft size={20} />}
          </button>
        </div>

        <nav className="space-y-2 w-full">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-4 text-sm font-bold rounded-[1.25rem] transition-all duration-200 group relative ${
                  isActive 
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-200" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                } ${isCollapsed ? "justify-center" : ""}`}
              >
                <span className={`text-xl transition-colors shrink-0 ${isActive ? "text-blue-400" : "text-slate-400 group-hover:text-slate-900"}`}>
                  {item.icon}
                </span>
                {!isCollapsed && <span className="truncate">{item.title}</span>}
                
                {isCollapsed && (
                   <div className="absolute left-full ml-4 px-3 py-2 bg-slate-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap font-black uppercase tracking-widest">
                     {item.title}
                   </div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className={`bg-slate-50 rounded-3xl border border-slate-100 transition-all ${isCollapsed ? "p-4" : "p-5"}`}>
          {!isCollapsed && (
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Access</p>
          )}
          <div className={`flex items-center gap-2 ${isCollapsed ? "justify-center" : ""}`}>
            <div className={`size-2 rounded-full animate-pulse shrink-0 ${role === 'admin' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
            {!isCollapsed && (
              <p className="text-sm font-black text-slate-900 capitalize truncate">{role}</p>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}