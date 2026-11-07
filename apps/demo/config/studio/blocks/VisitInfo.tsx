import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Cta, Section } from "../components";
import { resolveLucideIcon } from "../icons";

const VisitIcon = ({ icon }: { icon?: string }) => {
  return (
    <span className="st-visit-card__icon" aria-hidden="true">
      {resolveLucideIcon(icon, "MapPin", { size: 16, strokeWidth: 1.75 })}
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
    note: {
      type: "textarea",
      contentEditable: true,
      label: "Ghi chú dưới nút",
    },
  },
  defaultProps: {
    anchor: "ghe-tham",
    title: "GHÉ THĂM XƯỞNG",
    items: [
      {
        icon: "MapPin",
        label: "Địa chỉ",
        value: "51 Xô Viết Nghệ Tĩnh, Đà Nẵng",
      },
      {
        icon: "Clock",
        label: "Giờ mở cửa",
        value: "Thứ Ba – Chủ Nhật · 9:00 – 18:00",
      },
      {
        icon: "Calendar",
        label: "Lịch học",
        value: "Thứ Bảy & Chủ Nhật · 9:00 – 11:00",
      },
      {
        icon: "Globe",
        label: "Ngôn ngữ",
        value: "Tiếng Việt · English",
      },
      {
        icon: "Mail",
        label: "Liên hệ",
        value: "035 905 2044 · Zalo",
      },
    ],
    ctaLabel: "Đặt lịch trải nghiệm",
    ctaHref: "#dang-ky",
    note: "Chọn trải nghiệm và ngày phù hợp. Xưởng sẽ liên hệ xác nhận trong vòng 24 giờ.",
  },
  render: ({ anchor, title, items = [], ctaLabel, ctaHref, note, puck }) => (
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
