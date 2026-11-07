/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Section, SectionHead } from "../components";
import { imageField } from "../fields/imageField";

export type TestimonialsProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  lede: string;
  items: {
    quote: string;
    name: string;
    course: string;
    avatar: string;
  }[];
};

export const Testimonials: ComponentConfig<TestimonialsProps> = {
  label: "Cảm nhận học viên",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả" },
    items: {
      type: "array",
      label: "Cảm nhận",
      getItemSummary: (item, index) =>
        item.name || `Cảm nhận ${(index ?? 0) + 1}`,
      defaultItemProps: {
        quote: "",
        name: "Học viên",
        course: "Nền tảng",
        avatar: "",
      },
      arrayFields: {
        quote: { type: "textarea", contentEditable: true, label: "Nội dung" },
        name: { type: "text", contentEditable: true, label: "Tên" },
        course: { type: "text", contentEditable: true, label: "Khóa" },
        avatar: imageField("Ảnh đại diện"),
      },
    },
  },
  defaultProps: {
    anchor: "cam-nhan",
    eyebrow: "Học viên nói gì",
    title: "Điều các bạn mang về.",
    lede: "Không phải lời khen, mà là thứ các bạn làm được sau khóa học.",
    items: [
      {
        quote:
          "Mình đăng ký vì muốn có một buổi tối không nhìn màn hình. Sau buổi thứ ba thì nhận ra mình thật sự có thể vẽ. Quan trọng hơn là cách Mây sửa bài: chỉ đúng chỗ sai, không làm hộ.",
        name: "Ngọc Anh",
        course: "Nền tảng · K12",
        avatar: "",
      },
      {
        quote:
          "Lớp tám người nên không ai bị bỏ lại. Mình vẽ chậm, được chờ, được hỏi lại. Tác phẩm cuối khóa đang treo ở phòng khách và mình vẫn thấy tự hào.",
        name: "Minh Quân",
        course: "Nền tảng · K18",
        avatar: "",
      },
      {
        quote:
          "Điều mình không ngờ là phần màu nước. Trước đây mình sợ nước vì nó loang. Giờ mình biết cách để nó loang đúng ý. Ba tháng mentoring sau khóa vẫn rất đáng.",
        name: "Hà Linh",
        course: "Chuyên sâu · K15",
        avatar: "",
      },
    ],
  },
  render: ({ anchor, eyebrow, title, lede, items }) => (
    <Section id={anchor}>
      <SectionHead eyebrow={eyebrow} title={title} lede={lede} />

      <div className="st-quotes">
        {items.map((item, index) => (
          <blockquote
            className="st-quote"
            key={`${item.name}-${index}`}
            style={{ margin: 0 }}
          >
            <span className="st-quote__mark" aria-hidden="true">
              “
            </span>
            <p className="st-quote__body">{item.quote}</p>

            <footer className="st-quote__person">
              {item.avatar ? (
                <img
                  className="st-quote__avatar"
                  src={item.avatar}
                  alt={item.name}
                />
              ) : (
                <span
                  className="st-quote__avatar"
                  style={{ background: "var(--st-sage)" }}
                  aria-hidden="true"
                />
              )}
              <div>
                <cite
                  className="st-quote__name"
                  style={{ fontStyle: "normal" }}
                >
                  {item.name}
                </cite>
                <span className="st-quote__course">{item.course}</span>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </Section>
  ),
};
