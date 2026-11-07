import React from "react";
import type { ComponentConfig } from "@/core/types";

import { Link } from "../components";

export type AnnouncementBarProps = {
  enabled: boolean;
  text: string;
  linkLabel: string;
  href: string;
};

export const AnnouncementBar: ComponentConfig<AnnouncementBarProps> = {
  label: "Thông báo đầu trang",
  fields: {
    enabled: {
      type: "radio",
      label: "Hiển thị",
      options: [
        { label: "Có", value: true },
        { label: "Không", value: false },
      ],
    },
    text: { type: "text", contentEditable: true, label: "Nội dung" },
    linkLabel: {
      type: "text",
      contentEditable: true,
      label: "Chữ của liên kết",
    },
    href: { type: "text", label: "Liên kết" },
  },
  defaultProps: {
    enabled: false,
    text: "Khai giảng 12/11 · Còn 3 chỗ",
    linkLabel: "Giữ chỗ",
    href: "#dang-ky",
  },
  render: ({ enabled, text, linkLabel, href, puck }) => {
    if (!enabled) return <></>;

    return (
      <div className="st-announce">
        <div className="st-wrap st-announce__inner">
          <span className="st-announce__dot" aria-hidden="true" />
          <span>{text}</span>
          {linkLabel && (
            <Link href={href} editing={puck.isEditing}>
              {linkLabel} →
            </Link>
          )}
        </div>
      </div>
    );
  },
};
