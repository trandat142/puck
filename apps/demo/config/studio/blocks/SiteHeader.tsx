import React from "react";
import type { ComponentConfig } from "@/core/types";
import { SiteHeaderClient } from "./SiteHeaderClient";

export type SiteHeaderProps = {
  brand: string;
  brandSuffix: string;
  brandHref: string;
  nav: { label: string; href: string }[];
  ctaLabel: string;
  ctaHref: string;
  sticky: boolean;
  formCourses?: string;
};

export const SiteHeader: ComponentConfig<SiteHeaderProps> = {
  label: "Header",
  fields: {
    brand: { type: "text", contentEditable: true, label: "Tên studio" },
    brandSuffix: { type: "text", contentEditable: true, label: "Hậu tố nhỏ" },
    brandHref: { type: "text", label: "Link logo" },
    sticky: {
      type: "radio",
      label: "Dính khi cuộn",
      options: [
        { label: "Có", value: true },
        { label: "Không", value: false },
      ],
    },
    nav: {
      type: "array",
      label: "Menu",
      getItemSummary: (item) => item.label || "Mục",
      defaultItemProps: { label: "Mục", href: "#" },
      arrayFields: {
        label: { type: "text", contentEditable: true, label: "Nhãn" },
        href: { type: "text", label: "Liên kết" },
      },
    },
    ctaLabel: { type: "text", contentEditable: true, label: "Nút CTA" },
    formCourses: {
      type: "textarea",
      label: "Các khóa trong form đăng ký (mỗi dòng một khóa)",
    },
    ctaHref: { type: "text", label: "Link CTA" },
  },
  defaultProps: {
    brand: "Mọ Studio",
    brandSuffix: "",
    brandHref: "#top",
    sticky: true,
    nav: [
      { label: "Khám phá", href: "#trai-nghiem" },
      { label: "Về xưởng", href: "#ghe-tham" },
      { label: "Kỷ niệm", href: "#cong-dong" },
      { label: "Hỏi đáp", href: "#hoi-dap" },
    ],
    ctaLabel: "Đăng ký",
    ctaHref: "#dang-ky",
    formCourses:
      "Sơn dầu & Acrylic\nMàu nước\nWorkshop cuối tuần\nLớp chì cơ bản",
  },
  render: ({
    brand,
    brandSuffix,
    brandHref,
    nav,
    ctaLabel,
    ctaHref,
    sticky,
    formCourses,
    puck,
  }) => (
    <SiteHeaderClient
      brand={brand}
      brandSuffix={brandSuffix}
      brandHref={brandHref}
      nav={nav}
      ctaLabel={ctaLabel}
      ctaHref={ctaHref}
      sticky={sticky}
      formCourses={formCourses}
      editing={puck.isEditing}
    />
  ),
};
