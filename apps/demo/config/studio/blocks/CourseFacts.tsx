import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Section } from "../components";

export type CourseFactsProps = {
  anchor: string;
  items: { label: string; value: string }[];
};

export const CourseFacts: ComponentConfig<CourseFactsProps> = {
  label: "Thông tin khóa học",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    items: {
      type: "array",
      label: "Các mục",
      getItemSummary: (item) => item.label || "Mục",
      defaultItemProps: { label: "Nhãn", value: "Giá trị" },
      arrayFields: {
        label: { type: "text", contentEditable: true, label: "Nhãn" },
        value: { type: "text", contentEditable: true, label: "Giá trị" },
      },
    },
  },
  defaultProps: {
    anchor: "khoa-hoc",
    items: [
      { label: "Hình thức", value: "Offline tại xưởng" },
      { label: "Thời lượng", value: "2 đến 8 buổi · 2 giờ/buổi" },
      { label: "Sĩ số", value: "Tối đa 8 người" },
      { label: "Phù hợp", value: "Người lớn và trẻ từ 8 tuổi" },
    ],
  },
  render: ({ anchor, items }) => (
    <Section id={anchor} tight>
      <dl className="st-facts" style={{ margin: 0 }}>
        {items.map((item, index) => (
          <div className="st-facts__item" key={`${item.label}-${index}`}>
            <dt className="st-facts__label">{item.label}</dt>
            <dd className="st-facts__value" style={{ margin: 0 }}>
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  ),
};
