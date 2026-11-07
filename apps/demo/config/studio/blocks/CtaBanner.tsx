import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Cta, Eyebrow } from "../components";

export type CtaBannerProps = {
  anchor: string;
  eyebrow: string;
  heading: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export const CtaBanner: ComponentConfig<CtaBannerProps> = {
  label: "Kêu gọi đăng ký",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    heading: { type: "text", contentEditable: true, label: "Tiêu đề" },
    text: { type: "textarea", contentEditable: true, label: "Mô tả" },
    primaryLabel: { type: "text", contentEditable: true, label: "Nút chính" },
    primaryHref: { type: "text", label: "Link nút chính" },
    secondaryLabel: { type: "text", contentEditable: true, label: "Nút phụ" },
    secondaryHref: { type: "text", label: "Link nút phụ" },
  },
  defaultProps: {
    anchor: "hoc-thu",
    eyebrow: "Buổi học thử",
    heading: "Thử một buổi trước khi quyết định.",
    text: "Thứ Bảy hằng tuần, 9:00–10:30. Bạn vẽ một tĩnh vật nhỏ, dùng toa và màu của xưởng, không mất phí. Chỉ nhận 4 người mỗi buổi.",
    primaryLabel: "Giữ chỗ học thử",
    primaryHref: "#dang-ky",
    secondaryLabel: "Nhắn Zalo",
    secondaryHref: "https://zalo.me",
  },
  render: ({
    anchor,
    eyebrow,
    heading,
    text,
    primaryLabel,
    primaryHref,
    secondaryLabel,
    secondaryHref,
    puck,
  }) => (
    <section className="st-cta st-sec" id={anchor || undefined}>
      <div className="st-wrap st-cta__inner">
        <div className="st-cta__copy">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="st-h2">{heading}</h2>
          {text && <p className="st-lede">{text}</p>}
        </div>

        <div className="st-btn-row" style={{ marginTop: 0 }}>
          {primaryLabel && (
            <Cta href={primaryHref} variant="light" editing={puck.isEditing}>
              {primaryLabel}
            </Cta>
          )}
          {secondaryLabel && (
            <Cta href={secondaryHref} variant="on-ink" editing={puck.isEditing}>
              {secondaryLabel}
            </Cta>
          )}
        </div>
      </div>
    </section>
  ),
};
