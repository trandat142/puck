"use client";

import React, { useEffect, useRef } from "react";
import { LeadFormForm, type LeadFormField } from "./LeadFormForm";

export const DEFAULT_FORM_COURSES =
  "Sơn dầu & Acrylic\nMàu nước\nWorkshop cuối tuần\nLớp chì cơ bản";

/** Registration form shown in a native <dialog> opened from the header button. */
export const RegistrationModal = ({
  open,
  onClose,
  courses,
  editing,
}: {
  open: boolean;
  onClose: () => void;
  courses?: string;
  editing?: boolean;
}) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      // Start in the first field instead of on the close button.
      dialog.querySelector<HTMLInputElement>("input[name=name]")?.focus();
    }
    if (!open && dialog.open) dialog.close();

    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const fields: LeadFormField[] = [
    {
      label: "Họ và tên",
      name: "name",
      type: "text",
      required: true,
      placeholder: "Nguyễn Văn A",
      options: "",
    },
    {
      label: "Số điện thoại",
      name: "phone",
      type: "tel",
      required: true,
      placeholder: "0901 234 567",
      options: "",
    },
    {
      label: "Khóa quan tâm",
      name: "course",
      type: "select",
      required: false,
      placeholder: "Chọn một khóa",
      options: courses || DEFAULT_FORM_COURSES,
    },
    {
      label: "Ghi chú",
      name: "note",
      type: "textarea",
      required: false,
      placeholder: "Bạn muốn hỏi thêm điều gì?",
      options: "",
    },
  ];

  return (
    <dialog
      ref={ref}
      className="st-modal"
      aria-labelledby="st-modal-title"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the dialog element itself.
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="st-modal__panel">
        <button
          type="button"
          className="st-modal__close"
          aria-label="Đóng"
          onClick={onClose}
        >
          ×
        </button>
        <h2 className="st-modal__title" id="st-modal-title">
          Đăng ký học thử
        </h2>
        <p className="st-modal__lede">
          Để lại thông tin, Mọ Studio sẽ liên hệ xác nhận lịch với bạn.
        </p>
        {open && (
          <LeadFormForm
            fields={fields}
            submitLabel="Gửi đăng ký"
            note=""
            successTitle="Cảm ơn bạn đã đăng ký!"
            successText="Mọ Studio sẽ liên hệ với bạn trong thời gian sớm nhất."
            editing={editing}
          />
        )}
      </div>
    </dialog>
  );
};
