/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Section, SectionHead } from "../components";
import { imageField } from "../fields/imageField";

export type StudentGalleryProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  lede: string;
  columns: string;
  items: {
    image: string;
    imageAlt: string;
    student: string;
    course: string;
    note: string;
  }[];
};

export const StudentGallery: ComponentConfig<StudentGalleryProps> = {
  label: "Tác phẩm học viên",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả" },
    columns: {
      type: "select",
      label: "Số cột trên desktop",
      options: [
        { label: "2 cột", value: "2" },
        { label: "3 cột", value: "3" },
        { label: "4 cột", value: "4" },
      ],
    },
    items: {
      type: "array",
      label: "Tác phẩm",
      getItemSummary: (item, index) =>
        item.student || item.course || `Tác phẩm ${(index ?? 0) + 1}`,
      defaultItemProps: {
        image: "",
        imageAlt: "",
        student: "Học viên",
        course: "Nền tảng",
        note: "",
      },
      arrayFields: {
        image: imageField("Ảnh tác phẩm"),
        imageAlt: { type: "text", label: "Alt" },
        student: { type: "text", contentEditable: true, label: "Tên học viên" },
        course: { type: "text", contentEditable: true, label: "Khóa" },
        note: { type: "text", contentEditable: true, label: "Ghi chú" },
      },
    },
  },
  defaultProps: {
    anchor: "hoc-vien",
    eyebrow: "Tác phẩm học viên",
    title: "Người chưa từng vẽ, sau vài buổi tại xưởng.",
    lede: "Tất cả tác phẩm dưới đây được vẽ trong giờ học, trên toa tại xưởng. Ảnh chụp tại chỗ, không chỉnh màu.",
    columns: "3",
    items: [
      {
        image: "",
        imageAlt: "Tĩnh vật acrylic của học viên",
        student: "Ngọc Anh",
        course: "Lớp chì cơ bản",
        note: "Acrylic trên toa 50×70",
      },
      {
        image: "",
        imageAlt: "Nghiên cứu than chì của học viên",
        student: "Minh Quân",
        course: "Sơn dầu & Acrylic",
        note: "Than chì trên giấy A3",
      },
      {
        image: "",
        imageAlt: "Màu nước của học viên",
        student: "Hà Linh",
        course: "Màu nước",
        note: "Màu nước trên giấy 30×40",
      },
      {
        image: "",
        imageAlt: "Tác phẩm sáng tác của học viên",
        student: "Trung Hiếu",
        course: "Sơn dầu & Acrylic",
        note: "Acrylic trên toa 60×80",
      },
      {
        image: "",
        imageAlt: "Tĩnh vật của học viên",
        student: "Bảo Châu",
        course: "Lớp chì cơ bản",
        note: "Acrylic trên toa 40×50",
      },
      {
        image: "",
        imageAlt: "Ký họa của học viên",
        student: "Việt Dũng",
        course: "Workshop cuối tuần",
        note: "Than chì trên giấy A3",
      },
    ],
  },
  render: ({ anchor, eyebrow, title, lede, columns, items }) => (
    <Section id={anchor} tone="paper">
      <div className="st-gallery__head">
        <div>
          <SectionHead eyebrow={eyebrow} title={title} />
        </div>
        {lede && (
          <p className="st-lede" style={{ marginTop: 0, maxWidth: "42ch" }}>
            {lede}
          </p>
        )}
      </div>

      <div
        className="st-gallery__grid"
        style={{ "--st-cols": columns || "3" } as React.CSSProperties}
      >
        {items.map((item, index) => (
          <figure className="st-work" key={`${item.student}-${index}`}>
            <div className="st-work__mat">
              {item.image ? (
                <img
                  className="st-work__image"
                  src={item.image}
                  alt={item.imageAlt || item.student || "Tác phẩm học viên"}
                />
              ) : (
                <div
                  className="st-work__image st-placeholder"
                  role="img"
                  aria-label={item.imageAlt || "Tác phẩm học viên"}
                >
                  Tác phẩm
                </div>
              )}
            </div>
            <figcaption>
              <div className="st-work__caption">
                <span className="st-work__student">{item.student}</span>
                <span className="st-work__course">{item.course}</span>
              </div>
              {item.note && <p className="st-work__note">{item.note}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  ),
};
