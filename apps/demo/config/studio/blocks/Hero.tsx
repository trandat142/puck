/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Cta, Eyebrow } from "../components";
import { imageField } from "../fields/imageField";

export type HeroProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  accent: string;
  lede: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  imageRatio?: "3:4" | "2:3" | "4:5" | "1:1";
  ticketLabel: string;
  ticketValue: string;
};

export const Hero: ComponentConfig<HeroProps> = {
  label: "Hero",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    accent: { type: "text", contentEditable: true, label: "Phần nhấn màu" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả" },
    primaryLabel: { type: "text", contentEditable: true, label: "Nút chính" },
    primaryHref: { type: "text", label: "Link nút chính" },
    secondaryLabel: { type: "text", contentEditable: true, label: "Nút phụ" },
    secondaryHref: { type: "text", label: "Link nút phụ" },
    image: imageField("Ảnh hero"),
    imageAlt: { type: "text", label: "Alt" },
    imageCaption: {
      type: "text",
      contentEditable: true,
      label: "Chú thích ảnh",
    },
    imageRatio: {
      type: "select",
      label: "Tỉ lệ ảnh hero",
      options: [
        { label: "3:4 (Dọc chuẩn)", value: "3:4" },
        { label: "2:3 (Dọc cao)", value: "2:3" },
        { label: "4:5 (Dọc vừa)", value: "4:5" },
        { label: "1:1 (Vuông)", value: "1:1" },
      ],
    },
    ticketLabel: { type: "text", contentEditable: true, label: "Nhãn vé" },
    ticketValue: { type: "text", contentEditable: true, label: "Giá trị vé" },
  },
  defaultProps: {
    anchor: "",
    eyebrow: "Xưởng vẽ Mây · Hà Nội",
    title: "Cầm cọ. Chạm vào sắc màu.",
    accent: "Mang câu chuyện về nhà.",
    lede: "Khóa hội họa nền tảng & workshop nghệ thuật cho người lớn. Tám buổi, sĩ số tám, dụng cụ đầy đủ, không cần kinh nghiệm.",
    primaryLabel: "Khám phá các trải nghiệm",
    primaryHref: "#trai-nghiem",
    secondaryLabel: "Ghé thăm xưởng",
    secondaryHref: "#ghe-tham",
    image: "/hero-illustration.jpg",
    imageAlt: "Góc xưởng vẽ Mây Hà Nội",
    imageCaption: "Xưởng Mây · Tây Hồ, Hà Nội",
    imageRatio: "3:4",
    ticketLabel: "Khai giảng",
    ticketValue: "12.11 · còn 3 chỗ",
  },
  render: ({
    anchor,
    eyebrow,
    title,
    accent,
    lede,
    primaryLabel,
    primaryHref,
    secondaryLabel,
    secondaryHref,
    image,
    imageAlt,
    imageCaption,
    imageRatio = "3:4",
    ticketLabel,
    ticketValue,
    puck,
  }) => (
    <section className="st-hero st-sec" id={anchor || undefined}>
      <div className="st-wrap st-hero__grid">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="st-h1">
            {title} {accent && <em>{accent}</em>}
          </h1>
          {lede && <p className="st-lede">{lede}</p>}

          <div className="st-btn-row">
            {primaryLabel && (
              <Cta
                href={primaryHref}
                variant="primary"
                editing={puck.isEditing}
              >
                {primaryLabel}
              </Cta>
            )}
            {secondaryLabel && (
              <Cta
                href={secondaryHref}
                variant="secondary"
                editing={puck.isEditing}
              >
                {secondaryLabel}
              </Cta>
            )}
          </div>
        </div>

        <figure style={{ margin: 0 }}>
          <div
            className={`st-hero__frame st-hero--ratio-${(
              imageRatio || "3:4"
            ).replace(":", "-")}`}
          >
            {image ? (
              <img className="st-hero__image" src={image} alt={imageAlt} />
            ) : (
              <div
                className="st-hero__image st-placeholder"
                role="img"
                aria-label={imageAlt || "Ảnh hero"}
              >
                Ảnh hero
              </div>
            )}

            {ticketValue && (
              <div className="st-hero__ticket">
                <span>{ticketLabel}</span>
                <strong>{ticketValue}</strong>
              </div>
            )}
          </div>
          {imageCaption && (
            <figcaption className="st-hero__caption">
              <span>{imageCaption}</span>
              <span>04 / 05</span>
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  ),
};
