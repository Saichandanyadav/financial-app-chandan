"use client";

import { useUIStore } from "@/stores/ui-store";
import { useTransactionStore } from "@/stores/transaction-store";
import Modal from "@/components/ui/Modal";
import TransactionModalForm from "@/components/transactions/TransactionModalForm";

export default function ModalProvider() {
  const { modal, closeModal, addToast } = useUIStore();
  const { deleteTransaction, applyFilters } = useTransactionStore();

  if (!modal.open) return null;

  const handleDelete = () => {
    if (modal.transactionId) {
      deleteTransaction(modal.transactionId);
      applyFilters();
      addToast("Record deleted successfully", "success");
      closeModal();
    }
  };

  if (modal.type === "delete-confirmation") {
    return (
      <Modal title="Are you sure?" onClose={closeModal}>
        <div className="space-y-4">
          <p className="text-slate-500 font-medium leading-relaxed">
            This transaction will be permanently removed. This action cannot be undone.
          </p>
          <form id="modal-form" onSubmit={(e) => { e.preventDefault(); handleDelete(); }} />
        </div>
      </Modal>
    );
  }

  const title = modal.type === "edit-transaction" ? "Edit Entry" : "New Entry";

  return (
    <Modal title={title} onClose={closeModal}>
      <TransactionModalForm />
    </Modal>
  );
}