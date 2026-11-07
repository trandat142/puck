/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Eyebrow, Section, splitLines } from "../components";
import { imageField } from "../fields/imageField";

export type InstructorProps = {
  anchor: string;
  eyebrow: string;
  name: string;
  role: string;
  photo: string;
  photoAlt: string;
  bio: string;
  credentials: string;
};

export const Instructor: ComponentConfig<InstructorProps> = {
  label: "Giảng viên",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    name: { type: "text", contentEditable: true, label: "Tên" },
    role: { type: "text", contentEditable: true, label: "Vai trò" },
    photo: imageField("Ảnh chân dung"),
    photoAlt: { type: "text", label: "Alt" },
    bio: { type: "textarea", contentEditable: true, label: "Giới thiệu" },
    credentials: {
      type: "textarea",
      label: "Thành tích (mỗi dòng một ý)",
    },
  },
  defaultProps: {
    anchor: "giang-vien",
    eyebrow: "Người dẫn lớp",
    name: "Lê Thu Mây",
    role: "Họa sĩ · Sáng lập xưởng",
    photo: "",
    photoAlt: "Chân dung họa sĩ Lê Thu Mây",
    bio: "Mây học hội họa tại Đại học Mỹ thuật Việt Nam và hoàn thành MFA ở Glasgow. Chị mở Mọ Studio năm 2019 sau tám năm dạy vẽ cho người lớn và trẻ em, vì tin rằng người mới bắt đầu cần một không gian chậm và tử tế hơn là một lớp học đông người.",
    credentials:
      "MFA Painting, Glasgow School of Art\n2019 — nay: sáng lập và dẫn lớp tại Mọ Studio\nĐã dẫn hơn 40 khóa nền tảng cho người lớn và trẻ em\nTác phẩm trưng bày tại Đà Nẵng, Sài Gòn và Glasgow",
  },
  render: ({
    anchor,
    eyebrow,
    name,
    role,
    photo,
    photoAlt,
    bio,
    credentials,
  }) => (
    <Section id={anchor} tone="deep">
      <div className="st-instructor__grid">
        <div className="st-instructor__frame">
          {photo ? (
            <img className="st-instructor__image" src={photo} alt={photoAlt} />
          ) : (
            <div
              className="st-instructor__image st-placeholder"
              role="img"
              aria-label={photoAlt || "Ảnh giảng viên"}
            >
              Chân dung
            </div>
          )}
        </div>

        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="st-h2">{name}</h2>
          <p className="st-instructor__role">{role}</p>
          <p className="st-lede" style={{ marginTop: 0 }}>
            {bio}
          </p>

          {splitLines(credentials).length > 0 && (
            <ul className="st-instructor__creds">
              {splitLines(credentials).map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  ),
};
