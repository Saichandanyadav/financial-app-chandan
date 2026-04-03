// src/stores/ui-store.ts
import { create } from "zustand";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

type ModalType = "add-transaction" | "edit-transaction" | "delete-confirmation";

interface ModalState {
  open: boolean;
  type: ModalType;
  transactionId?: string;
}

interface UIState {
  toasts: Toast[];
  modal: ModalState | { open: false };
  darkMode: boolean;
  toastIdCounter: number;

  addToast: (message: string, type: ToastType) => void;
  removeToast: (id: number) => void;
  openModal: (type: ModalType, transactionId?: string) => void;
  closeModal: () => void;
  toggleDarkMode: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  toasts: [],
  modal: { open: false },
  darkMode: false,
  toastIdCounter: 0,

  addToast: (message, type) =>
    set((state) => {
      const id = state.toastIdCounter + 1;
      return {
        toasts: [...state.toasts, { id, message, type }],
        toastIdCounter: id,
      };
    }),

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  openModal: (type, transactionId) =>
    set({ modal: { open: true, type, transactionId } }),

  closeModal: () => set({ modal: { open: false } }),

  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
}));