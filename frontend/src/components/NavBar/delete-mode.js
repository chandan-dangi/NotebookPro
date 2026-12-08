"use client";

import { FiAlertTriangle } from "react-icons/fi";

export default function DeleteModal({
  open,
  onClose,
  onConfirm,
  loading = false,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-[2rem]">
      <div className="w-full max-w-[42rem] rounded-[1.6rem] bg-white p-[2.4rem] shadow-2xl">
        <div className="flex items-center gap-[1.4rem]">
          <div className="flex h-[5rem] w-[5rem] items-center justify-center rounded-full bg-red-100">
            <FiAlertTriangle className="text-[2.6rem] text-red-600" />
          </div>

          <div>
            <h2 className="text-[2rem] font-bold text-gray-900">Delete Note</h2>

            <p className="mt-[0.4rem] text-[1.4rem] text-gray-500">
              Are you sure you want to delete this note?
            </p>

            <p className="text-[1.4rem] text-red-500">
              This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-[2.8rem] flex justify-end gap-[1.2rem]">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-[1rem] border border-gray-300 px-[2rem] py-[1rem] text-[1.5rem] font-medium hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="rounded-[1rem] bg-red-600 px-[2rem] py-[1rem] text-[1.5rem] font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
