import React from "react";
import type { ComponentConfig } from "@/core/types";

import { Link } from "../components";

export type SiteFooterProps = {
  brand: string;
  tagline: string;
  columns: { title: string; links: { label: string; href: string }[] }[];
  address: string;
  hours: string;
  socials: { label: string; href: string }[];
  copyright: string;
};

export const SiteFooter: ComponentConfig<SiteFooterProps> = {
  label: "Footer",
  fields: {
    brand: { type: "text", contentEditable: true, label: "Tên studio" },
    tagline: {
      type: "textarea",
      contentEditable: true,
      label: "Giới thiệu ngắn",
    },
    columns: {
      type: "array",
      label: "Cột liên kết",
      getItemSummary: (item) => item.title || "Cột",
      defaultItemProps: { title: "Cột", links: [] },
      arrayFields: {
        title: { type: "text", contentEditable: true, label: "Tiêu đề cột" },
        links: {
          type: "array",
          label: "Liên kết",
          getItemSummary: (item) => item.label || "Liên kết",
          defaultItemProps: { label: "Liên kết", href: "#" },
          arrayFields: {
            label: { type: "text", contentEditable: true, label: "Nhãn" },
            href: { type: "text", label: "Liên kết" },
          },
        },
      },
    },
    address: { type: "textarea", contentEditable: true, label: "Địa chỉ" },
    hours: { type: "textarea", contentEditable: true, label: "Giờ mở cửa" },
    socials: {
      type: "array",
      label: "Mạng xã hội",
      getItemSummary: (item) => item.label || "Kênh",
      defaultItemProps: { label: "Kênh", href: "#" },
      arrayFields: {
        label: { type: "text", contentEditable: true, label: "Nhãn" },
        href: { type: "text", label: "Liên kết" },
      },
    },
    copyright: { type: "text", contentEditable: true, label: "Dòng bản quyền" },
  },
  defaultProps: {
    brand: "Xưởng Mây",
    tagline:
      "Lớp hội họa nền tảng cho người lớn, mở tại Hà Nội từ 2019. Sĩ số nhỏ, dụng cụ đầy đủ, không cần kinh nghiệm.",
    columns: [
      {
        title: "Khóa học",
        links: [
          { label: "Sơn dầu & Acrylic", href: "#trai-nghiem" },
          { label: "Màu nước trong trẻo", href: "#trai-nghiem" },
          { label: "Workshop cuối tuần", href: "#trai-nghiem" },
          { label: "Khóa nền tảng · 8 buổi", href: "#trai-nghiem" },
        ],
      },
      {
        title: "Xưởng",
        links: [
          { label: "Về xưởng vẽ", href: "#ghe-tham" },
          { label: "Kỷ niệm học viên", href: "#cong-dong" },
          { label: "Hỏi đáp", href: "#hoi-dap" },
          { label: "Liên hệ đặt lịch", href: "#dang-ky" },
        ],
      },
      {
        title: "Ghé xưởng",
        links: [
          { label: "Zalo", href: "https://zalo.me" },
          { label: "Instagram", href: "https://instagram.com" },
          { label: "Facebook", href: "https://facebook.com" },
          { label: "Google Maps", href: "https://maps.google.com" },
        ],
      },
    ],
    address: "28 ngõ 12 Tô Ngọc Vân, Tây Hồ, Hà Nội",
    hours: "Thứ Ba – Chủ Nhật · 9:00 – 18:00",
    socials: [
      { label: "Zalo", href: "https://zalo.me" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Facebook", href: "https://facebook.com" },
    ],
    copyright: "© 2026 Xưởng Mây · Điều khoản & Chính sách",
  },
  render: ({
    brand,
    tagline,
    columns,
    address,
    hours,
    socials,
    copyright,
    puck,
  }) => (
    <footer className="st-footer">
      <div className="st-wrap">
        <div className="st-footer__top">
          <div>
            <div className="st-footer__brand">{brand}</div>
            {tagline && <p className="st-footer__tagline">{tagline}</p>}
            {address && (
              <p
                className="st-footer__tagline"
                style={{ marginTop: 16, whiteSpace: "pre-line" }}
              >
                {address}
              </p>
            )}
            {hours && (
              <p
                className="st-footer__tagline"
                style={{ marginTop: 8, whiteSpace: "pre-line" }}
              >
                {hours}
              </p>
            )}
          </div>

          {columns.map((column, index) => (
            <div key={`${column.title}-${index}`}>
              <h3 className="st-footer__col-title">{column.title}</h3>
              <ul className="st-footer__links">
                {(column.links || []).map((link, linkIndex) => (
                  <li key={`${link.label}-${linkIndex}`}>
                    <Link href={link.href} editing={puck.isEditing}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="st-footer__bottom">
          <span>{copyright}</span>
          <nav className="st-footer__socials" aria-label="Mạng xã hội">
            {socials.map((social, index) => (
              <Link
                key={`${social.label}-${index}`}
                href={social.href}
                editing={puck.isEditing}
              >
                {social.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  ),
};
