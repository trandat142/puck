import React from "react";
import type { ComponentConfig } from "@/core/types";
import {
  Calendar,
  Clock,
  Compass,
  Globe,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Cta, Section } from "../components";

const ICON_MAP: Record<string, LucideIcon> = {
  MapPin,
  Clock,
  Globe,
  Mail,
  Phone,
  Sparkles,
  Calendar,
  Compass,
  Heart,
  MessageCircle,
};

function resolveIcon(name?: string): LucideIcon {
  if (!name) return MapPin;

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

  return MapPin;
}

const VisitIcon = ({ icon }: { icon?: string }) => {
  if (icon && icon.trim().startsWith("<svg")) {
    return (
      <span
        className="st-visit-card__icon"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: icon }}
      />
    );
  }

  const IconComponent = resolveIcon(icon);
  return (
    <span className="st-visit-card__icon" aria-hidden="true">
      <IconComponent size={16} strokeWidth={1.75} />
    </span>
  );
};

export type VisitInfoItem = {
  icon: string;
  label: string;
  value: string;
};

export type VisitInfoProps = {
  anchor?: string;
  title: string;
  items: VisitInfoItem[];
  ctaLabel: string;
  ctaHref: string;
  note: string;
};

export const VisitInfo: ComponentConfig<VisitInfoProps> = {
  label: "Thông tin ghé thăm",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    items: {
      type: "array",
      label: "Thông tin liên hệ",
      getItemSummary: (item, index) =>
        item.label
          ? `${item.label}: ${item.value || ""}`
          : `Mục ${(index ?? 0) + 1}`,
      defaultItemProps: {
        icon: "MapPin",
        label: "Thông tin mới",
        value: "Chi tiết liên hệ",
      },
      arrayFields: {
        icon: { type: "text", label: "Icon" },
        label: { type: "text", contentEditable: true, label: "Nhãn" },
        value: { type: "text", contentEditable: true, label: "Giá trị" },
      },
    },
    ctaLabel: { type: "text", contentEditable: true, label: "Nhãn nút CTA" },
    ctaHref: { type: "text", label: "Link nút CTA" },
    note: { type: "textarea", contentEditable: true, label: "Ghi chú dưới nút" },
  },
  defaultProps: {
    anchor: "ghe-tham",
    title: "GHÉ THĂM XƯỞNG",
    items: [
      {
        icon: "MapPin",
        label: "Địa chỉ",
        value: "28 ngõ 12 Tô Ngọc Vân, Tây Hồ, Hà Nội",
      },
      {
        icon: "Clock",
        label: "Giờ mở cửa",
        value: "Thứ Ba – Chủ Nhật · 9:00 – 18:00",
      },
      {
        icon: "Globe",
        label: "Ngôn ngữ",
        value: "Tiếng Việt · English",
      },
      {
        icon: "Mail",
        label: "Liên hệ",
        value: "xuongmay.art@gmail.com · 0912 xxx xxx",
      },
    ],
    ctaLabel: "Đặt lịch trải nghiệm",
    ctaHref: "#dat-cho",
    note: "Chọn trải nghiệm và ngày phù hợp. Xưởng sẽ liên hệ xác nhận trong vòng 24 giờ.",
  },
  render: ({
    anchor,
    title,
    items = [],
    ctaLabel,
    ctaHref,
    note,
    puck,
  }) => (
    <Section id={anchor}>
      <div className="st-visit-card">
        {title && <h2 className="st-visit-card__title">{title}</h2>}

        {items && items.length > 0 && (
          <ul className="st-visit-card__list">
            {items.map((item, index) => (
              <li
                key={`${item.label || "item"}-${index}`}
                className="st-visit-card__item"
              >
                <VisitIcon icon={item.icon} />
                <div className="st-visit-card__detail">
                  <span className="st-visit-card__label">{item.label}</span>
                  <span className="st-visit-card__value">{item.value}</span>
                </div>
              </li>
            ))}
          </ul>
        )}

        {(ctaLabel || note) && (
          <div className="st-visit-card__actions">
            {ctaLabel && (
              <Cta
                href={ctaHref}
                variant="primary"
                className="st-btn--accent"
                editing={puck?.isEditing}
              >
                {ctaLabel}
              </Cta>
            )}
            {note && <p className="st-visit-card__note">{note}</p>}
          </div>
        )}
      </div>
    </Section>
  ),
};
