/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { imageField } from "../fields/imageField";

export type CourseItem = {
  title: string;
  subtitle: string;
  sessions: string;
  teacher: string;
  schedule: string;
  capacity: string;
  price: string;
  audience?: string;
  program?: string;
  image: string;
  href: string;
};

export type CourseCardsProps = {
  anchor?: string;
  label: string;
  linkLabel: string;
  linkHref: string;
  items: CourseItem[];
};

/** Course cards: photo on the left, facts and lists on the right, one course per row. */
export const CourseCards: ComponentConfig<CourseCardsProps> = {
  label: "Khóa học",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    label: { type: "text", contentEditable: true, label: "Nhãn mục" },
    linkLabel: { type: "text", contentEditable: true, label: "Chữ liên kết" },
    linkHref: { type: "text", label: "Link liên kết" },
    items: {
      type: "array",
      label: "Các khóa học",
      getItemSummary: (item, index) => item.title || `Khóa ${(index ?? 0) + 1}`,
      defaultItemProps: {
        title: "KHÓA MỚI",
        subtitle: "Mô tả ngắn cho khóa học",
        sessions: "8 buổi",
        teacher: "Giáo viên",
        schedule: "Thứ 7 · 19:30–21:30",
        capacity: "Tối đa 8 học viên",
        price: "2.400.000 VNĐ",
        audience: "Người mới bắt đầu",
        program: "Bút chì và giấy vẽ\nLuyện nét và sắc độ",
        image: "/hero-illustration.jpg",
        href: "#dang-ky",
      },
      arrayFields: {
        title: { type: "text", contentEditable: true, label: "Tên khóa" },
        subtitle: { type: "text", contentEditable: true, label: "Mô tả ngắn" },
        sessions: { type: "text", contentEditable: true, label: "Số buổi" },
        teacher: { type: "text", contentEditable: true, label: "Giáo viên" },
        schedule: {
          type: "text",
          contentEditable: true,
          label: "Thời gian học",
        },
        capacity: { type: "text", contentEditable: true, label: "Sĩ số" },
        price: { type: "text", contentEditable: true, label: "Học phí" },
        audience: {
          type: "textarea",
          contentEditable: true,
          label: "Dành cho (mỗi dòng một ý)",
        },
        program: {
          type: "textarea",
          contentEditable: true,
          label: "Bạn sẽ học (mỗi dòng một ý)",
        },
        image: imageField("Ảnh"),
        href: { type: "text", label: "Link" },
      },
    },
  },
  defaultProps: {
    anchor: "khoa-hoc",
    label: "KHÓA HỌC",
    linkLabel: "",
    linkHref: "#khoa-hoc",
    items: [
      {
        title: "Lớp chì cơ bản",
        subtitle: "Dành cho người chưa học vẽ, học từ nền tảng lên nâng cao",
        sessions: "8 buổi",
        teacher: "Lê Thu Mây",
        schedule: "Tự chọn lịch · 2–3 buổi/tuần",
        capacity: "",
        price: "650.000đ / tháng",
        audience:
          "Học viên chưa bao giờ học vẽ\nĐam mê vẽ, học cho biết\nTừ 8 tuổi, không cần năng khiếu",
        program:
          "Giới thiệu bút chì, giấy vẽ và tẩy\nCách gọt và cầm bút chì đúng chuẩn\nLuyện nét và sắc độ\nÁnh sáng, khối, mảng và vẽ hình khối\nVẽ tĩnh vật và phác thảo ý tưởng",
        image: "/sketch-sculptures.jpg",
        href: "#dang-ky",
      },
    ],
  },
  render: ({ anchor, label, items = [] }) => (
    <section id={anchor || undefined} className="st-courses">
      <div className="st-courses__head">
        <span className="st-courses__label">{label}</span>
      </div>
      <div className="st-courses__grid">
        {items.map((item, index) => (
          <article key={`${item.title}-${index}`} className="st-courses__card">
            <span className="st-courses__caption">• {item.title}</span>
            {item.image ? (
              <img
                className="st-courses__image"
                src={item.image}
                alt={item.title}
              />
            ) : (
              <div
                className="st-courses__image st-placeholder"
                role="img"
                aria-label={item.title}
              />
            )}
            <div className="st-courses__body">
              <p className="st-courses__subtitle">{item.subtitle}</p>
              <dl className="st-courses__facts">
                {item.sessions && (
                  <div>
                    <dt>Số buổi</dt>
                    <dd>{item.sessions}</dd>
                  </div>
                )}
                {item.teacher && (
                  <div>
                    <dt>Giáo viên</dt>
                    <dd>{item.teacher}</dd>
                  </div>
                )}
                {item.schedule && (
                  <div>
                    <dt>Thời gian</dt>
                    <dd>{item.schedule}</dd>
                  </div>
                )}
                {item.capacity && (
                  <div>
                    <dt>Sĩ số</dt>
                    <dd>{item.capacity}</dd>
                  </div>
                )}
                {item.price && (
                  <div>
                    <dt>Học phí</dt>
                    <dd>{item.price}</dd>
                  </div>
                )}
              </dl>
              {item.audience && (
                <div className="st-courses__list">
                  <h4>Dành cho</h4>
                  <ul>
                    {item.audience
                      .split("\n")
                      .filter(Boolean)
                      .map((l, i) => (
                        <li key={`a-${i}`}>{l}</li>
                      ))}
                  </ul>
                </div>
              )}
              {item.program && (
                <div className="st-courses__list">
                  <h4>Bạn sẽ học</h4>
                  <ul>
                    {item.program
                      .split("\n")
                      .filter(Boolean)
                      .map((l, i) => (
                        <li key={`p-${i}`}>{l}</li>
                      ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  ),
};
