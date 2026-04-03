// components/transactions/DeleteConfirmationModal.tsx
"use client";

import { create } from "zustand";
import Button from "@/components/ui/Button";
import { useUIStore } from "@/stores/ui-store";

interface DeleteModalState {
  open: boolean;
  id: string | null;
  onConfirm: ((id: string) => void) | null;
}

const useDeleteModalStore = create<DeleteModalState>(() => ({
  open: false,
  id: null,
  onConfirm: null,
}));

export default function DeleteConfirmationModal() {
  const { open, id, onConfirm } = useDeleteModalStore();
  const { closeModal } = useUIStore();

  if (!open) return null;

  const handleConfirm = () => {
    if (id && onConfirm) {
      onConfirm(id);
    }
    closeModal();
    useDeleteModalStore.setState({ open: false, id: null, onConfirm: null });
  };

  const handleClose = () => {
    closeModal();
    useDeleteModalStore.setState({ open: false, id: null, onConfirm: null });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-900">Confirm Delete</h3>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm text-slate-600">
            This transaction will be permanently deleted. This action cannot be undone.
          </p>
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-slate-100">
          <Button onClick={handleClose} variant="secondary" size="sm" className="w-full">
            Cancel
          </Button>
          <Button onClick={handleConfirm} variant="danger" size="sm" className="w-full">
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

DeleteConfirmationModal.open = (id: string, onConfirm: (id: string) => void) => {
  useDeleteModalStore.setState({ open: true, id, onConfirm });
};