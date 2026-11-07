/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig, CustomField } from "@/core/types";
import { imageField } from "../fields/imageField";

export type ScenicBannerProps = {
  anchor?: string;
  bgImage?: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

/** Split welcome block: copy on the left, photo on the right. */
export const ScenicBanner: ComponentConfig<ScenicBannerProps> = {
  label: "Chào mừng (chia đôi)",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    title: { type: "textarea", contentEditable: true, label: "Tiêu đề" },
    description: { type: "textarea", contentEditable: true, label: "Mô tả" },
    ctaLabel: { type: "text", contentEditable: true, label: "Nhãn liên kết" },
    ctaHref: { type: "text", label: "Link liên kết" },
    bgImage: imageField("Ảnh bên phải") as CustomField<any>,
  },
  defaultProps: {
    anchor: "",
    bgImage: "/hanoi-street.jpg",
    title: "MỘT CÁCH SÁNG TẠO ĐỂ CHẬM LẠI GIỮA HÀ NỘI",
    description:
      "Gặp gỡ những người bạn mới, lắng nghe những câu chuyện đời thường và tạo nên một tác phẩm ý nghĩa mang về nhà.",
    ctaLabel: "Tìm hiểu thêm",
    ctaHref: "#ghe-tham",
  },
  render: ({ anchor, bgImage, title, description, ctaLabel, ctaHref }) => (
    <section id={anchor || undefined} className="st-welcome">
      <div className="st-welcome__text">
        {title && <h2 className="st-welcome__title">{title}</h2>}
        {description && <p className="st-welcome__desc">{description}</p>}
        {ctaLabel && (
          <a className="st-welcome__link" href={ctaHref || "#"}>
            {ctaLabel}
            <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
      <div className="st-welcome__media">
        {bgImage ? (
          <img
            className="st-welcome__image"
            src={bgImage}
            alt={title || "Chào mừng"}
          />
        ) : (
          <div
            className="st-welcome__image st-placeholder"
            role="img"
            aria-label={title || "Chào mừng"}
          />
        )}
      </div>
    </section>
  ),
};
