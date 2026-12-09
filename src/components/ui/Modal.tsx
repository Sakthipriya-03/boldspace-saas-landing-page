"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
};

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#263529]/60 p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-md rounded-[2rem] border border-[#E7E6DC] bg-[#FAF9F5] p-9 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="text-3xl text-[#8B9E7D]">✿</span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full px-3 py-1 text-2xl text-[#344536] transition hover:bg-[#E5EBDD]"
          >
            ×
          </button>
        </div>

        <h2
          id="modal-title"
          className="mt-7 text-3xl font-medium tracking-tight text-[#344536]"
        >
          {title}
        </h2>

        <div>{children}</div>
      </div>
    </div>
  );
}