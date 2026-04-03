"use client";

import { useRef } from "react";
import { LuCalendar } from "react-icons/lu";

interface DateRangePickerProps {
  from: string;
  to: string;
  onFromChange: (val: string) => void;
  onToChange: (val: string) => void;
  className?: string;
}

export default function DateRangePicker({ from, to, onFromChange, onToChange, className = "" }: DateRangePickerProps) {
  const fromRef = useRef<HTMLInputElement>(null);
  const toRef = useRef<HTMLInputElement>(null);

  const handleContainerClick = (ref: React.RefObject<HTMLInputElement | null>) => {
    if (ref.current) {
      if ('showPicker' in HTMLInputElement.prototype) {
        ref.current.showPicker();
      } else {
        ref.current.click();
      }
    }
  };

  return (
    <div className={`flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100 ${className}`}>
      <LuCalendar className="text-slate-400 size-4 shrink-0" />
      <div className="flex items-center flex-1">
        <div
          className="relative flex-1 cursor-pointer group"
          onClick={() => handleContainerClick(fromRef)}
        >
          <input
            ref={fromRef}
            type="date"
            value={from}
            onChange={(e) => onFromChange(e.target.value)}
            className="absolute opacity-0 pointer-events-none"
          />
          <div className="text-[11px] font-black text-slate-900 uppercase tracking-tighter group-hover:text-blue-600 transition-colors">
            {from ? from.split("-").reverse().join("/") : "DD/MM/YYYY"}
          </div>
        </div>

        <span className="text-slate-300 font-bold px-2">—</span>

        <div
          className="relative flex-1 text-right sm:text-left cursor-pointer group"
          onClick={() => handleContainerClick(toRef)}
        >
          <input
            ref={toRef}
            type="date"
            value={to}
            onChange={(e) => onToChange(e.target.value)}
            className="absolute opacity-0 pointer-events-none"
          />
          <div className="text-[11px] font-black text-slate-900 uppercase tracking-tighter group-hover:text-blue-600 transition-colors">
            {to ? to.split("-").reverse().join("/") : "DD/MM/YYYY"}
          </div>
        </div>
      </div>
    </div>
  );
}