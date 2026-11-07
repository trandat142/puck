import React from "react";
import type { ComponentConfig } from "@/core/types";
import {
  Award,
  Brush,
  Coffee,
  Compass,
  Feather,
  Gift,
  Heart,
  Palette,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Section } from "../components";

const ICON_MAP: Record<string, LucideIcon> = {
  Palette,
  Users,
  Gift,
  Sparkles,
  Heart,
  Brush,
  Star,
  Coffee,
  Feather,
  Sun,
  Award,
  ShieldCheck,
  Smile,
  Compass,
};

function resolveIcon(name?: string): LucideIcon {
  if (!name) return Sparkles;

  if (ICON_MAP[name]) {
    return ICON_MAP[name];
  }

  const pascalName = name
    .split(/[-_\s]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");

  if (ICON_MAP[pascalName]) {
    return ICON_MAP[pascalName];
  }

  const anyIcons = LucideIcons as unknown as Record<
    string,
    LucideIcon | undefined
  >;
  const dynamicIcon = anyIcons[pascalName] || anyIcons[name];
  if (
    dynamicIcon &&
    (typeof dynamicIcon === "function" || typeof dynamicIcon === "object")
  ) {
    return dynamicIcon;
  }

  return Sparkles;
}

const ValueIcon = ({ icon }: { icon?: string }) => {
  if (icon && icon.trim().startsWith("<svg")) {
    return (
      <span
        className="st-value-strip__icon"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: icon }}
      />
    );
  }

  const IconComponent = resolveIcon(icon);
  return (
    <span className="st-value-strip__icon" aria-hidden="true">
      <IconComponent size={22} strokeWidth={1.75} />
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
