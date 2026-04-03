import React from "react";

export default function Button({ children, variant = "primary", size = "md", className = "", ...props }: any) {
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100",
    secondary: "bg-slate-100 text-slate-600 hover:bg-slate-200",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100",
    outline: "border-2 border-slate-100 text-slate-600 hover:bg-slate-50",
  };
  
  const sizes = {
    xs: "px-3 py-1.5 text-[10px]",
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
  };

  return (
    <button
      className={`${variants[variant as keyof typeof variants]} ${sizes[size as keyof typeof sizes]} rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}