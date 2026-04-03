"use client";

import Button from "@/components/ui/Button";

export default function Modal({ title, children, onClose }: any) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-md w-full overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-50">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400">✕</button>
        </div>
        <div className="px-8 py-6">{children}</div>
        <div className="flex items-center gap-3 px-8 py-6 bg-slate-50/50">
          <Button onClick={onClose} variant="secondary" className="flex-1">Cancel</Button>
          <Button type="submit" form="modal-form" variant="primary" className="flex-1">Confirm</Button>
        </div>
      </div>
    </div>
  );
}