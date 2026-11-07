import type { ComponentConfig } from "@/core/types";
import { imageField } from "../fields/imageField";
import { TeacherSliderClient } from "./TeacherSliderClient";

export type TeacherItem = {
  name: string;
  role: string;
  bio: string;
  linkLabel: string;
  linkHref: string;
  photo: string;
  accent: string;
};

export type TeacherSliderProps = {
  anchor?: string;
  label: string;
  lede: string;
  items: TeacherItem[];
};

/**
 * Teacher slider: a large portrait on the left, name and bio in the middle,
 * a small artwork on the right. Advances on its own every 6s.
 */
export const TeacherSlider: ComponentConfig<TeacherSliderProps> = {
  label: "Giáo viên (slider tự động)",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    label: { type: "text", contentEditable: true, label: "Tiêu đề mục" },
    lede: {
      type: "textarea",
      contentEditable: true,
      label: "Mô tả bên phải tiêu đề",
    },
    items: {
      type: "array",
      label: "Các giáo viên",
      getItemSummary: (item, index) =>
        item.name || `Giáo viên ${(index ?? 0) + 1}`,
      defaultItemProps: {
        name: "Tên giáo viên",
        role: "GIÁO VIÊN",
        bio: "Giới thiệu ngắn về giáo viên.",
        linkLabel: "Xem hồ sơ",
        linkHref: "#",
        photo: "/hero-illustration.jpg",
        accent: "/still-life-wine.jpg",
      },
      arrayFields: {
        name: { type: "text", contentEditable: true, label: "Tên" },
        role: { type: "text", contentEditable: true, label: "Nhãn" },
        bio: { type: "textarea", contentEditable: true, label: "Giới thiệu" },
        linkLabel: {
          type: "text",
          contentEditable: true,
          label: "Chữ liên kết",
        },
        linkHref: { type: "text", label: "Link liên kết" },
        photo: imageField("Ảnh chân dung (lớn)"),
        accent: imageField("Ảnh tác phẩm (nhỏ)"),
      },
    },
  },
  defaultProps: {
    anchor: "giao-vien",
    label: "ĐỘI NGŨ GIẢNG VIÊN",
    lede: "Những người hướng dẫn bạn từ nét cọ đầu tiên đến khi tự tin vẽ một mình. Mỗi giảng viên đều có hồ sơ giảng dạy riêng, từ hội họa nền tảng đến màu nước và chân dung. Lớp nhỏ để mỗi học viên được góp ý trực tiếp trên từng bài vẽ.",
    items: [
      {
        name: "Lê Thu Mây",
        role: "Giáo viên sáng lập",
        bio: "Tốt nghiệp MFA Painting tại Glasgow. Dẫn hơn 40 khóa nền tảng cho người lớn và trẻ em, tin rằng người mới bắt đầu cần một nhóm nhỏ và sự kiên nhẫn.",
        linkLabel: "",
        linkHref: "#giao-vien",
        photo: "/hero-illustration.jpg",
        accent: "/still-life-wine.jpg",
      },
      {
        name: "Trần Minh Anh",
        role: "Giáo viên màu nước",
        bio: "Chuyên về màu nước và phong cảnh Đà Nẵng, miền Trung. Hướng dẫn học viên kiểm soát độ loang và giữ sự trong trẻo trong từng nét vẽ.",
        linkLabel: "",
        linkHref: "#giao-vien",
        photo: "/oil-painting-easel.jpg",
        accent: "/sketch-sculptures.jpg",
      },
    ],
  },
  render: ({ anchor, label, lede, items = [] }) => (
    <section id={anchor || undefined} className="st-teacher-section">
      {label && (
        <div className="st-courses__head st-teacher-section__head">
          <span className="st-courses__label">{label}</span>
          {lede && <p className="st-teacher-section__lede">{lede}</p>}
        </div>
      )}
      <TeacherSliderClient items={items} />
    </section>
  ),
};
