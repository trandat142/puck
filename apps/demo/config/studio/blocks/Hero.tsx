/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { imageField } from "../fields/imageField";
import { HeroSlider, type HeroSlide } from "./HeroSlider";

export type HeroProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  accent: string;
  primaryLabel: string;
  primaryHref: string;
  slides: HeroSlide[];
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
    slides: {
      type: "array",
      label: "Các ảnh (slider)",
      getItemSummary: (item, index) => item.imageAlt || `Ảnh ${(index ?? 0) + 1}`,
      defaultItemProps: { image: "/hero-painting.jpg", imageAlt: "Ảnh banner" },
      arrayFields: {
        image: imageField("Ảnh"),
        imageAlt: { type: "text", label: "Alt" },
      },
    },
  },
  defaultProps: {
    anchor: "",
    eyebrow: "Khai giảng 12.11 · Mọ Studio, Hà Nội",
    title: "Cầm cọ. Chạm vào sắc màu.",
    accent: "Mang câu chuyện về nhà.",
    primaryLabel: "Khám phá các trải nghiệm",
    primaryHref: "#trai-nghiem",
    slides: [
      { image: "/hero-painting.jpg", imageAlt: "Tranh phong cảnh mùa thu" },
      { image: "/hero-orchard.jpg", imageAlt: "Tranh vườn cây và bờ biển" },
    ],
  },
  // Image only: the copy and button fields stay in the editor, but are not rendered.
  // The title is kept as a visually hidden heading so the page keeps its <h1>.
  render: ({ anchor, title, slides }) => (
    <section className="st-hero-full" id={anchor || undefined}>
      <HeroSlider slides={slides} />
      {title && (
        <h1
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            overflow: "hidden",
            clip: "rect(0 0 0 0)",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </h1>
      )}
    </section>
  ),
};
