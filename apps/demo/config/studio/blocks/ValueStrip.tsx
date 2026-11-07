/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Section, splitLines } from "../components";
import { imageField } from "../fields/imageField";

export type ValueItem = {
  title: string;
  description: string;
  image: string;
};

export type ValueStripProps = {
  anchor?: string;
  items: ValueItem[];
};

/**
 * Three-column category strip: each column has a heading with an arrow, an
 * image, and a list. The list comes from `description`, one entry per line.
 */
export const ValueStrip: ComponentConfig<ValueStripProps> = {
  label: "Danh mục (3 cột)",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    items: {
      type: "array",
      label: "Các cột",
      getItemSummary: (item, index) =>
        item.title || `Cột ${(index ?? 0) + 1}`,
      defaultItemProps: {
        title: "DANH MỤC MỚI",
        description: "Mục một\nMục hai\nMục ba",
        image: "/hero-illustration.jpg",
      },
      arrayFields: {
        title: {
          type: "text",
          label: "Tiêu đề",
          contentEditable: true,
        },
        image: imageField("Ảnh"),
        description: {
          type: "textarea",
          label: "Danh sách (mỗi dòng một mục)",
          contentEditable: true,
        },
      },
    },
  },
  defaultProps: {
    anchor: "gia-tri",
    items: [
      {
        title: "SÁNG TẠO",
        description: "Vẽ sơn dầu & acrylic\nMàu nước\nTĩnh vật & phong cảnh",
        image: "/hero-illustration.jpg",
      },
      {
        title: "KẾT NỐI",
        description: "Nhóm nhỏ 4–8 người\nWorkshop cuối tuần\nKhóa nền tảng",
        image: "/hero-illustration.jpg",
      },
      {
        title: "MANG VỀ",
        description: "Đóng khung tranh\nDụng cụ đầy đủ\nẢnh kỷ niệm",
        image: "/hero-illustration.jpg",
      },
    ],
  },
  render: ({ anchor, items }) => (
    <Section id={anchor} tight>
      <div className="st-value-strip">
        {(items || []).map((item, index) => (
          <div
            className="st-value-strip__item"
            key={`${item.title || "item"}-${index}`}
          >
            <div className="st-value-strip__head">
              <h3 className="st-value-strip__title">{item.title}</h3>
              <span className="st-value-strip__arrow" aria-hidden="true">
                →
              </span>
            </div>
            {item.image ? (
              <img
                className="st-value-strip__image"
                src={item.image}
                alt={item.title || "Danh mục"}
              />
            ) : (
              <div
                className="st-value-strip__image st-placeholder"
                role="img"
                aria-label={item.title || "Danh mục"}
              />
            )}
            <ul className="st-value-strip__list">
              {splitLines(item.description).map((line, i) => (
                <li key={`${line}-${i}`}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  ),
};
