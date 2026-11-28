import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Eyebrow, Section } from "../components";

export type FaqProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  lede: string;
  items: { question: string; answer: string }[];
};

export const Faq: ComponentConfig<FaqProps> = {
  label: "Hỏi đáp",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả" },
    items: {
      type: "array",
      label: "Câu hỏi",
      getItemSummary: (item, index) =>
        item.question || `Câu hỏi ${(index ?? 0) + 1}`,
      defaultItemProps: { question: "Câu hỏi mới", answer: "" },
      arrayFields: {
        question: { type: "text", contentEditable: true, label: "Câu hỏi" },
        answer: { type: "textarea", contentEditable: true, label: "Trả lời" },
      },
    },
  },
  defaultProps: {
    anchor: "hoi-dap",
    eyebrow: "",
    title: "Những điều hay được hỏi.",
    lede: "Chưa thấy câu trả lời? Nhắn Zalo cho xưởng, thường trả lời trong ngày.",
    items: [
      {
        question: "Tôi chưa từng vẽ, có học được không?",
        answer:
          "Đây là lớp dành cho người bắt đầu. Bạn không cần biết pha màu hay dựng hình trước. Buổi đầu tiên bắt đầu từ cách cầm cọ và cách đo tỉ lệ.",
      },
      {
        question: "Tôi bận, có thể học bù không?",
        answer:
          "Lớp Sơn dầu & Acrylic và Lớp chì cơ bản được học bù 1 buổi trong cùng khóa nếu báo trước 24 giờ. Lớp chì cơ bản linh hoạt chọn lịch từng tuần.",
      },
      {
        question: "Học phí đã gồm dụng cụ chưa?",
        answer:
          "Đã gồm toa, màu, cọ và khung cơ bản tại xưởng. Bạn chỉ cần mang sổ ghi chép và quần áo có thể dính màu.",
      },
      {
        question: "Có lớp cho trẻ em không?",
        answer:
          "Có. Xưởng nhận học viên từ 8 tuổi. Lớp chì cơ bản dành cho các em từ 8 đến 12 tuổi, người lớn có thể đi cùng để hỗ trợ.",
      },
      {
        question: "Hủy khóa thì có được hoàn tiền?",
        answer:
          "Hoàn 100% nếu báo trước 7 ngày khai giảng, 50% nếu báo trước 48 giờ. Sau khi khóa bắt đầu, xưởng giữ học phí và hỗ trợ chuyển sang khóa sau.",
      },
    ],
  },
  render: ({ anchor, eyebrow, title, lede, items }) => (
    <Section id={anchor} tone="paper">
      <div className="st-faq__grid">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="st-h2">{title}</h2>
          {lede && <p className="st-lede">{lede}</p>}
        </div>

        <div>
          {items.map((item, index) => (
            <details
              className="st-faq__item"
              key={`${item.question}-${index}`}
              open={index === 0}
            >
              <summary className="st-faq__q">{item.question}</summary>
              {item.answer && <p className="st-faq__a">{item.answer}</p>}
            </details>
          ))}
        </div>
      </div>
    </Section>
  ),
};
