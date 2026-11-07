/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Cta } from "../components";
import { imageField } from "../fields/imageField";

export type HeroProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  accent: string;
  primaryLabel: string;
  primaryHref: string;
  image: string;
  imageAlt: string;
};

/** Full-view hero: one edge-to-edge image with centred copy on top. */
export const Hero: ComponentConfig<HeroProps> = {
  label: "Hero",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Dòng ngày / nhãn" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    accent: { type: "text", contentEditable: true, label: "Dòng phụ (nhấn)" },
    primaryLabel: { type: "text", contentEditable: true, label: "Nút" },
    primaryHref: { type: "text", label: "Link nút" },
    image: imageField("Ảnh full-view"),
    imageAlt: { type: "text", label: "Alt" },
  },
  defaultProps: {
    anchor: "",
    eyebrow: "Khai giảng 12.11 · Xưởng Mây, Hà Nội",
    title: "Cầm cọ. Chạm vào sắc màu.",
    accent: "Mang câu chuyện về nhà.",
    primaryLabel: "Khám phá các trải nghiệm",
    primaryHref: "#trai-nghiem",
    image: "/hero-landscape.png",
    imageAlt: "Góc xưởng vẽ Mây Hà Nội",
  },
  render: ({
    anchor,
    eyebrow,
    title,
    accent,
    primaryLabel,
    primaryHref,
    image,
    imageAlt,
    puck,
  }) => (
    <section className="st-hero-full" id={anchor || undefined}>
      {image ? (
        <img className="st-hero-full__image" src={image} alt={imageAlt} />
      ) : (
        <div
          className="st-hero-full__image st-placeholder"
          role="img"
          aria-label={imageAlt || "Ảnh full-view"}
        >
          Ảnh full-view
        </div>
      )}
      <div className="st-hero-full__overlay" aria-hidden="true" />

      <div className="st-hero-full__content">
        {eyebrow && <p className="st-hero-full__eyebrow">{eyebrow}</p>}
        <h1 className="st-hero-full__title">
          {title}
          {accent && <span className="st-hero-full__accent">{accent}</span>}
        </h1>
        {primaryLabel && (
          <div className="st-hero-full__cta">
            <Cta
              href={primaryHref}
              variant="primary"
              editing={puck.isEditing}
            >
              {primaryLabel}
            </Cta>
          </div>
        )}
      </div>
    </section>
  ),
};
