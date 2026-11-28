import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Eyebrow, Section, splitLines } from "../components";
import { LeadFormForm, type LeadFormField } from "./LeadFormForm";

export type LeadFormProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  lede: string;
  bullets: string;
  submitLabel: string;
  note: string;
  successTitle: string;
  successText: string;
  fields: LeadFormField[];
};

export const LeadForm: ComponentConfig<LeadFormProps> = {
  label: "Form đăng ký",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả" },
    bullets: { type: "textarea", label: "Gạch đầu dòng (mỗi dòng một ý)" },
    submitLabel: { type: "text", contentEditable: true, label: "Nhãn nút gửi" },
    note: {
      type: "textarea",
      contentEditable: true,
      label: "Ghi chú cạnh nút",
    },
    successTitle: {
      type: "text",
      contentEditable: true,
      label: "Tiêu đề khi gửi xong",
    },
    successText: {
      type: "textarea",
      contentEditable: true,
      label: "Nội dung khi gửi xong",
    },
    fields: {
      type: "array",
      label: "Các ô trong form",
      getItemSummary: (item) => item.label || item.name || "Ô",
      defaultItemProps: {
        label: "Ô mới",
        name: "field",
        type: "text",
        required: false,
        placeholder: "",
        options: "",
      },
      arrayFields: {
        label: { type: "text", contentEditable: true, label: "Nhãn" },
        name: { type: "text", label: "Tên field" },
        type: {
          type: "select",
          label: "Kiểu",
          options: [
            { label: "Text", value: "text" },
            { label: "Số điện thoại", value: "tel" },
            { label: "Email", value: "email" },
            { label: "Đoạn văn", value: "textarea" },
            { label: "Chọn một", value: "select" },
          ],
        },
        required: {
          type: "radio",
          label: "Bắt buộc",
          options: [
            { label: "Có", value: true },
            { label: "Không", value: false },
          ],
        },
        placeholder: { type: "text", label: "Placeholder" },
        options: {
          type: "textarea",
          label: "Lựa chọn (chỉ cho kiểu Chọn một)",
        },
      },
    },
  },
  defaultProps: {
    anchor: "dang-ky",
    eyebrow: "Đăng ký",
    title: "Giữ một chỗ trong lớp tới.",
    lede: "Điền thông tin, xưởng sẽ gọi lại trong vòng một ngày làm việc để xác nhận lịch và gửi hướng dẫn chuẩn bị.",
    bullets:
      "Tư vấn miễn phí, không chèo kéo\nGiữ chỗ 48 giờ trước khi cần đóng phí\nCó thể đổi sang lớp khác một lần",
    submitLabel: "Gửi đăng ký",
    note: "Xưởng chỉ dùng thông tin để liên hệ về khóa học.",
    successTitle: "Đã nhận đăng ký.",
    successText:
      "Cảm ơn bạn. Xưởng sẽ gọi lại trong vòng một ngày làm việc. Nếu cần gấp, nhắn Zalo cho xưởng.",
    fields: [
      {
        label: "Họ và tên",
        name: "name",
        type: "text",
        required: true,
        placeholder: "Nguyễn An",
        options: "",
      },
      {
        label: "Số điện thoại",
        name: "phone",
        type: "tel",
        required: true,
        placeholder: "09xx xxx xxx",
        options: "",
      },
      {
        label: "Email",
        name: "email",
        type: "email",
        required: false,
        placeholder: "ban@email.com",
        options: "",
      },
      {
        label: "Khóa quan tâm",
        name: "course",
        type: "select",
        required: true,
        placeholder: "Chọn khóa",
        options:
          "Sơn dầu & Acrylic\nMàu nước\nWorkshop cuối tuần\nLớp chì cơ bản",
      },
      {
        label: "Bạn muốn bắt đầu khi nào?",
        name: "note",
        type: "textarea",
        required: false,
        placeholder: "Ví dụ: cuối tuần này hoặc thứ Bảy tuần sau",
        options: "",
      },
    ],
  },
  render: ({
    anchor,
    eyebrow,
    title,
    lede,
    bullets,
    submitLabel,
    note,
    successTitle,
    successText,
    fields,
    puck,
  }) => (
    <Section id={anchor} tone="deep">
      <div className="st-form">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="st-h2">{title}</h2>
          {lede && <p className="st-lede">{lede}</p>}

          {splitLines(bullets).length > 0 && (
            <ul className="st-instructor__creds">
              {splitLines(bullets).map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>
          )}
        </div>

        <LeadFormForm
          fields={fields}
          submitLabel={submitLabel}
          note={note}
          successTitle={successTitle}
          successText={successText}
          editing={puck.isEditing}
        />
      </div>
    </Section>
  ),
};
