import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Section } from "../components";
import { resolveLucideIcon } from "../icons";

const ValueIcon = ({ icon }: { icon?: string }) => {
  return (
    <span className="st-value-strip__icon" aria-hidden="true">
      {resolveLucideIcon(icon, "Sparkles", { size: 22, strokeWidth: 1.75 })}
    </span>
  );
};

export type ValueItem = {
  icon: string;
  title: string;
  description: string;
};

export type ValueStripProps = {
  anchor?: string;
  items: ValueItem[];
};

export const ValueStrip: ComponentConfig<ValueStripProps> = {
  label: "Giá trị cốt lõi",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    items: {
      type: "array",
      label: "Các giá trị",
      getItemSummary: (item, index) =>
        item.title || `Giá trị ${(index ?? 0) + 1}`,
      defaultItemProps: {
        icon: "Sparkles",
        title: "GIÁ TRỊ MỚI",
        description: "Mô tả ngắn gọn về giá trị trải nghiệm.",
      },
      arrayFields: {
        icon: {
          type: "select",
          label: "Biểu tượng",
          options: [
            { label: "Bảng màu (Palette)", value: "Palette" },
            { label: "Kết nối / Sĩ số (Users)", value: "Users" },
            { label: "Quà tặng / Mang về (Gift)", value: "Gift" },
            { label: "Lấp lánh / Cảm hứng (Sparkles)", value: "Sparkles" },
            { label: "Trái tim / Tận tâm (Heart)", value: "Heart" },
            { label: "Cọ vẽ (Brush)", value: "Brush" },
            { label: "Ngôi sao (Star)", value: "Star" },
            { label: "Thư giãn (Coffee)", value: "Coffee" },
            { label: "Nhẹ nhàng (Feather)", value: "Feather" },
            { label: "Mặt trời (Sun)", value: "Sun" },
          ],
        },
        title: {
          type: "text",
          label: "Tiêu đề",
          contentEditable: true,
        },
        description: {
          type: "textarea",
          label: "Mô tả",
          contentEditable: true,
        },
      },
    },
  },
  defaultProps: {
    anchor: "gia-tri",
    items: [
      {
        icon: "Palette",
        title: "SÁNG TẠO",
        description: "Tự tay hoàn thiện tác phẩm từ nét cọ đầu tiên",
      },
      {
        icon: "Users",
        title: "KẾT NỐI",
        description: "Không gian nhóm nhỏ ấm cúng, thân tình",
      },
      {
        icon: "Gift",
        title: "MANG VỀ",
        description: "Đóng khung tranh mang về làm kỷ niệm ngay sau buổi học",
      },
    ],
  },
  render: ({ anchor, items }) => (
    <Section id={anchor} tight>
      <div className="st-value-strip">
        {(items || []).map((item, index) => (
          <div
            className="st-value-strip__item"
            key={`${item.title || "item"}-${index}`}
          >
            <ValueIcon icon={item.icon} />
            <h3 className="st-value-strip__title">{item.title}</h3>
            <p className="st-value-strip__desc">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  ),
};
