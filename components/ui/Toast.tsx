import { useEffect, useState } from "react";

export default function Toast({ message, type, onClose }: any) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const colors = {
    success: "bg-slate-900 text-white",
    error: "bg-rose-600 text-white",
    info: "bg-blue-600 text-white",
    warning: "bg-amber-500 text-white",
  };

  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-4 rounded-[1.5rem] shadow-2xl flex items-center gap-3 transition-all duration-500 transform ${visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"} ${colors[type as keyof typeof colors]}`}>
      <span className="text-sm font-bold tracking-wide">{message}</span>
      <button onClick={onClose} className="opacity-50 hover:opacity-100">✕</button>
    </div>
  );
}