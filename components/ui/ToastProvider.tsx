//components/ui/ToastProvider.tsx
"use client";

import { useUIStore } from "@/stores/ui-store";
import Toast from "@/components/ui/Toast";

export default function ToastProvider() {
  const { toasts, removeToast } = useUIStore();

  return (
    <div>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}