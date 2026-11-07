/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Eyebrow, Section } from "../components";
import { Reveal } from "../Reveal";
import { imageField } from "../fields/imageField";

const initialsOf = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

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
        course: "Lớp chì cơ bản",
        avatar: "",
      },
      arrayFields: {
        quote: { type: "textarea", contentEditable: true, label: "Nội dung" },
        name: { type: "text", label: "Tên" },
        course: { type: "text", contentEditable: true, label: "Khóa" },
        avatar: imageField("Ảnh đại diện"),
      },
    },
  },
  defaultProps: {
    anchor: "cam-nhan",
    eyebrow: "",
    title: "Điều các bạn mang về.",
    lede: "Không phải lời khen, mà là thứ các bạn làm được sau khóa học. Mỗi học viên rời xưởng với một bức tranh tự tay hoàn thiện, một cách nhìn mới về màu sắc và sự tự tin khi cầm cọ. Lớp nhỏ, giảng viên theo sát từng nét, nên mỗi tiến bộ đều đến từ chính những buổi vẽ của bạn.",
    items: [
      {
        quote:
          "Mình đăng ký vì muốn có một buổi tối không nhìn màn hình. Sau buổi thứ ba thì nhận ra mình thật sự có thể vẽ. Quan trọng hơn là cách chị Mây sửa bài: chỉ đúng chỗ sai, không làm hộ.",
        name: "Ngọc Anh",
        course: "Lớp chì cơ bản",
        avatar: "",
      },
      {
        quote:
          "Lớp tám người nên không ai bị bỏ lại. Mình vẽ chậm, được chờ, được hỏi lại. Tác phẩm cuối khóa đang treo ở phòng khách và mình vẫn thấy tự hào.",
        name: "Minh Quân",
        course: "Sơn dầu & Acrylic",
        avatar: "",
      },
      {
        quote:
          "Điều mình không ngờ là phần màu nước. Trước đây mình sợ nước vì nó loang. Giờ mình biết cách để nó loang đúng ý. Sau khóa mình vẫn tự vẽ mỗi cuối tuần.",
        name: "Hà Linh",
        course: "Màu nước",
        avatar: "",
      },
    ],
  },
  render: ({ anchor, eyebrow, title, lede, items }) => (
    <Section id={anchor}>
      <Reveal className="st-testimonials__head">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="st-h2">{title}</h2>
        </div>
        {lede && <p className="st-lede st-testimonials__lede">{lede}</p>}
      </Reveal>

      <div className="st-quotes">
        {items.map((item, index) => (
          <Reveal
            as="blockquote"
            className="st-quote"
            key={`${item.name}-${index}`}
            style={{ margin: 0 }}
            delay={index * 0.1}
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
                  className="st-quote__avatar st-quote__avatar--initials"
                  aria-hidden="true"
                >
                  {initialsOf(item.name)}
                </span>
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
          </Reveal>
        ))}
      </div>
    </Section>
  ),
};
