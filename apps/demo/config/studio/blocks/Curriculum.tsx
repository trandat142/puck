import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Section, SectionHead } from "../components";

export type CurriculumProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  lede: string;
  modules: {
    title: string;
    sessions: string;
    skills: string;
    outcome: string;
  }[];
};

export const Curriculum: ComponentConfig<CurriculumProps> = {
  label: "Lộ trình học",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả" },
    modules: {
      type: "array",
      label: "Các module",
      getItemSummary: (item, index) =>
        `0${(index ?? 0) + 1} · ${item.title || "Module"}`,
      defaultItemProps: {
        title: "Module mới",
        sessions: "1 buổi",
        skills: "",
        outcome: "",
      },
      arrayFields: {
        title: { type: "text", contentEditable: true, label: "Tên module" },
        sessions: { type: "text", contentEditable: true, label: "Số buổi" },
        skills: {
          type: "textarea",
          contentEditable: true,
          label: "Kỹ năng (mỗi dòng một ý)",
        },
        outcome: { type: "textarea", contentEditable: true, label: "Kết quả" },
      },
    },
  },
  defaultProps: {
    anchor: "lo-trinh",
    eyebrow: "Lộ trình 8 buổi",
    title: "Từ nét chì đầu tiên đến tác phẩm treo tường.",
    lede: "Mỗi buổi là một bài tập hoàn chỉnh. Bạn mang về một tác phẩm sau mỗi hai buổi, không phải chờ đến cuối khóa.",
    modules: [
      {
        title: "Quan sát & dựng hình",
        sessions: "2 buổi",
        skills: "Đo tỉ lệ bằng cọ\nDựng khối bằng than chì\nSửa lỗi phối cảnh",
        outcome: "Một bản chì tĩnh vật A3.",
      },
      {
        title: "Giá trị & ánh sáng",
        sessions: "2 buổi",
        skills: "Thang độ xám 9 bậc\nĐặt sáng tối\nChuyển sắc mềm",
        outcome: "Một nghiên cứu đậm nhạt trên giấy toa.",
      },
      {
        title: "Màu nước",
        sessions: "2 buổi",
        skills: "Pha màu trên bảng\nLoang ướt trên ướt\nChồng lớp khô",
        outcome: "Hai tĩnh vật màu nước 30×40.",
      },
      {
        title: "Acrylic & sáng tác",
        sessions: "2 buổi",
        skills:
          "Xây nền bằng cọ bản\nChọn bảng màu giới hạn\nMở rộng từ phác thảo",
        outcome: "Một tác phẩm 50×70 hoàn chỉnh.",
      },
    ],
  },
  render: ({ anchor, eyebrow, title, lede, modules }) => (
    <Section id={anchor} tone="paper">
      <SectionHead eyebrow={eyebrow} title={title} lede={lede} />

      <div>
        {modules.map((module, index) => (
          <article className="st-module" key={`${module.title}-${index}`}>
            <span className="st-module__index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div>
              <h3 className="st-module__title">{module.title}</h3>
              {module.skills && (
                <p className="st-module__skills">{module.skills}</p>
              )}
            </div>

            <div className="st-module__side">
              {module.sessions && (
                <span className="st-module__sessions">{module.sessions}</span>
              )}
              {module.outcome && (
                <p className="st-module__outcome">{module.outcome}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  ),
};
