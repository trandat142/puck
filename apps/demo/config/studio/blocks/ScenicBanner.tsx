/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig, CustomField } from "@/core/types";
import { imageField } from "../fields/imageField";
import { resolveLucideIcon } from "../icons";

export type ScenicBadge = {
  icon?: string;
  label: string;
};

export type ScenicBannerProps = {
  anchor?: string;
  bgImage?: string;
  title: string;
  description: string;
  badges: ScenicBadge[];
};

export const ScenicBanner: ComponentConfig<ScenicBannerProps> = {
  label: "Banner cảnh quan",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    bgImage: imageField("Ảnh nền toàn cảnh") as CustomField<any>,
    title: { type: "text", contentEditable: true, label: "Tiêu đề banner" },
    description: { type: "textarea", contentEditable: true, label: "Mô tả" },
    badges: {
      type: "array",
      label: "Các điểm nổi bật",
      getItemSummary: (item, index) =>
        item.label || `Điểm nổi bật ${(index ?? 0) + 1}`,
      defaultItemProps: {
        icon: "Sparkles",
        label: "Điểm nổi bật",
      },
      arrayFields: {
        icon: { type: "text", label: "Icon" },
        label: { type: "text", contentEditable: true, label: "Nhãn" },
      },
    },
  },
  defaultProps: {
    anchor: "",
    bgImage: "/hero-illustration.jpg",
    title: "MỘT CÁCH SÁNG TẠO ĐỂ CHẬM LẠI GIỮA HÀ NỘI",
    description:
      "Gặp gỡ những người bạn mới, lắng nghe những câu chuyện đời thường và tạo nên một tác phẩm ý nghĩa mang về nhà.",
    badges: [
      { icon: "Users", label: "Nhóm nhỏ 4–8 người" },
      { icon: "MapPin", label: "Xưởng vẽ Tây Hồ, Hà Nội" },
      { icon: "Heart", label: "Dành cho người mới bắt đầu" },
    ],
  },
  render: ({ anchor, bgImage, title, description, badges = [] }) => (
    <section id={anchor || undefined} className="st-scenic">
      <div className="st-scenic__media">
        {bgImage ? (
          <img
            className="st-scenic__image"
            src={bgImage}
            alt={title || "Banner cảnh quan"}
          />
        ) : (
          <div
            className="st-scenic__image st-placeholder"
            role="img"
            aria-label={title || "Banner cảnh quan"}
          />
        )}
        <div className="st-scenic__overlay" aria-hidden="true" />
        <div className="st-scenic__content">
          {title && <h2 className="st-scenic__title">{title}</h2>}
          {description && <p className="st-scenic__desc">{description}</p>}
        </div>
      </div>

      {badges && badges.length > 0 && (
        <div className="st-scenic__badges">
          <div className="st-wrap">
            <div className="st-scenic__badges-inner">
              {badges.map((badge, index) => (
                <div
                  key={`${badge.label || "badge"}-${index}`}
                  className="st-scenic__badge-item"
                >
                  <span className="st-scenic__badge-icon" aria-hidden="true">
                    {resolveLucideIcon(badge.icon, "Sparkles", {
                      size: 16,
                      strokeWidth: 2,
                    })}
                  </span>
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  ),
};
