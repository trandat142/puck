import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Cta, Link } from "../components";

export type SiteHeaderProps = {
  brand: string;
  brandSuffix: string;
  brandHref: string;
  nav: { label: string; href: string }[];
  ctaLabel: string;
  ctaHref: string;
  sticky: boolean;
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
    ctaHref: { type: "text", label: "Link CTA" },
  },
  defaultProps: {
    brand: "Xưởng Mây",
    brandSuffix: "Hà Nội",
    brandHref: "#top",
    sticky: false,
    nav: [
      { label: "Khám phá", href: "#trai-nghiem" },
      { label: "Về xưởng", href: "#ghe-tham" },
      { label: "Kỷ niệm", href: "#cong-dong" },
      { label: "Hỏi đáp", href: "#hoi-dap" },
    ],
    ctaLabel: "Đăng ký",
    ctaHref: "#dang-ky",
  },
  render: ({
    brand,
    brandSuffix,
    brandHref,
    nav,
    ctaLabel,
    ctaHref,
    sticky,
    puck,
  }) => (
    <header
      className={`st-header${sticky ? " st-header--sticky" : ""}`}
      id="top"
    >
      <div className="st-wrap st-header__inner">
        <Link
          className="st-header__brand"
          href={brandHref}
          editing={puck.isEditing}
        >
          {brand}
          {brandSuffix && <span>{brandSuffix}</span>}
        </Link>

        <nav className="st-header__nav" aria-label="Chính">
          {nav.map((item, index) => (
            <Link
              key={`${item.label}-${index}`}
              className="st-header__link"
              href={item.href}
              editing={puck.isEditing}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {ctaLabel && (
          <Cta
            href={ctaHref}
            variant="primary"
            className="st-header__cta"
            editing={puck.isEditing}
          >
            {ctaLabel}
          </Cta>
        )}
      </div>
    </header>
  ),
};
