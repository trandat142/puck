import React from "react";
import type { ComponentConfig } from "@/core/types";
import { imageField } from "../fields/imageField";
import { ExperienceCatalogClient } from "./ExperienceCatalogClient";

/** One artwork shown in the grid under a course. */
export type CourseWork = {
  image: string;
  artist?: string;
  /** CSS aspect-ratio, e.g. "4 / 5". Empty keeps the photo's own ratio. */
  ratio?: string;
};

/**
 * A course: its tab name, its facts and the artworks shown under it. Tabs are
 * built from the course names, so there is nothing to keep in sync by hand.
 */
export type CourseInfo = {
  name: string;
  sessions?: string;
  teacher?: string;
  schedule?: string;
  capacity?: string;
  price?: string;
  audience?: string;
  program?: string;
  works?: CourseWork[];
};

/**
 * Legacy shape: artworks used to live in a separate list, tied to a course by
 * matching `category` text. Still read so older saved pages keep rendering.
 */
export type ExperienceItem = {
  artist?: string;
  category: string;
  title?: string;
  image1: string;
};

export type ExperienceCatalogProps = {
  anchor?: string;
  eyebrow: string;
  title: string;
  lede: string;
  courses?: CourseInfo[];
  /** Legacy: tab names, one per line. Superseded by `courses`. */
  categories?: string;
  /** Legacy: see ExperienceItem. */
  items?: ExperienceItem[];
};

export const ExperienceCatalog: ComponentConfig<ExperienceCatalogProps> = {
  label: "Danh mục khóa học",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả ngắn" },
    courses: {
      type: "array",
      label: "Các khóa học",
      getItemSummary: (item, index) => item.name || `Khóa ${(index ?? 0) + 1}`,
      defaultItemProps: { name: "TÊN KHÓA", works: [] },
      arrayFields: {
        name: { type: "text", label: "Tên khóa (hiện thành tab)" },
        sessions: { type: "text", contentEditable: true, label: "Số buổi" },
        teacher: { type: "text", contentEditable: true, label: "Giáo viên" },
        schedule: {
          type: "text",
          contentEditable: true,
          label: "Thời gian học",
        },
        capacity: { type: "text", contentEditable: true, label: "Sĩ số" },
        price: { type: "text", contentEditable: true, label: "Học phí" },
        audience: { type: "textarea", label: "Dành cho (mỗi dòng một ý)" },
        program: { type: "textarea", label: "Bạn sẽ học (mỗi dòng một ý)" },
        works: {
          type: "array",
          label: "Tác phẩm của khóa",
          getItemSummary: (item, index) =>
            item.artist || `Tác phẩm ${(index ?? 0) + 1}`,
          defaultItemProps: { image: "" },
          arrayFields: {
            image: imageField("Ảnh tác phẩm"),
            artist: {
              type: "text",
              contentEditable: true,
              label: "Tên người vẽ (hiện khi hover)",
            },
            ratio: {
              type: "select",
              label: "Tỉ lệ ảnh",
              options: [
                { label: "Mặc định (giữ tỉ lệ gốc)", value: "" },
                { label: "1:1 (Vuông)", value: "1 / 1" },
                { label: "4:5 (Dọc vừa)", value: "4 / 5" },
                { label: "3:4 (Dọc)", value: "3 / 4" },
                { label: "2:3 (Dọc cao)", value: "2 / 3" },
                { label: "4:3 (Ngang)", value: "4 / 3" },
                { label: "3:2 (Ngang rộng)", value: "3 / 2" },
                { label: "16:9 (Ngang dài)", value: "16 / 9" },
              ],
            },
          },
        },
      },
    },
  },
  defaultProps: {
    anchor: "trai-nghiem",
    eyebrow: "CÁC KHÓA HỌC",
    title: "Chọn khóa học phù hợp và bắt đầu vẽ cùng một nhóm nhỏ",
    lede: "Mỗi khóa gồm dụng cụ, màu vẽ và hướng dẫn trực tiếp từ giáo viên. Bạn chỉ cần mang theo sự tò mò.",
    courses: [
      {
        name: "Sơn dầu & Acrylic",
        sessions: "8 buổi",
        teacher: "Đặng Hải Yến",
        schedule: "Thứ Bảy · 9:00–11:30",
        capacity: "Tối đa 8 học viên",
        price: "2.400.000đ",
        audience:
          "Người muốn học sơn dầu và acrylic từ đầu\nCó sẵn tinh thần tự tay pha màu",
        program:
          "Pha màu và độ dày của sơn\nVẽ tĩnh vật bằng sơn dầu\nHoàn thiện một bức tranh 30×40 để mang về",
        works: [
          { image: "/oil-painting-easel.jpg", artist: "Đặng Hải Yến" },
          { image: "/student-art-5.png", artist: "Ngô Mai Phương" },
        ],
      },
      {
        name: "Màu nước",
        sessions: "4 buổi",
        teacher: "Trần Minh Anh",
        schedule: "Thứ Bảy · 14:00–16:00",
        capacity: "Tối đa 8 học viên",
        price: "1.200.000đ",
        audience: "Người thích màu nước và phong cảnh\nChưa từng vẽ màu nước",
        program:
          "Kỹ thuật loang nước ướt trên ướt\nKiểm soát sắc độ\nVẽ phong cảnh hoặc tĩnh vật đơn giản",
        works: [{ image: "/hanoi-street.jpg", artist: "Trần Minh Anh" }],
      },
      {
        name: "Workshop cuối tuần",
        sessions: "2 buổi",
        teacher: "Đội ngũ giảng viên Mọ Studio",
        schedule: "Thứ Bảy & Chủ Nhật · 9:00–11:00",
        capacity: "Tối đa 10 học viên",
        price: "890.000đ",
        audience: "Người muốn thử một buổi vẽ ngắn\nPhù hợp cho nhóm bạn",
        program:
          "Vẽ nón lá hoặc quạt giấy\nHọa tiết truyền thống\nMang về một món quà tự tay làm",
        works: [
          {
            image: "/illustration-mario.jpg",
            artist: "Đội ngũ giảng viên Mọ Studio",
          },
          { image: "/student-start.png", artist: "Hoàng Đức Minh" },
        ],
      },
      {
        name: "Lớp chì cơ bản",
        sessions: "8 buổi",
        teacher: "Lê Thu Mây",
        schedule: "Tự chọn lịch · 2–3 buổi/tuần",
        capacity: "Tối đa 8 học viên",
        price: "650.000đ / tháng",
        audience:
          "Học viên chưa bao giờ học vẽ\nĐam mê vẽ, học cho biết\nTừ 8 tuổi, không cần năng khiếu",
        program:
          "Giới thiệu bút chì, giấy vẽ và tẩy\nCách gọt và cầm bút chì đúng chuẩn\nLuyện nét và sắc độ\nÁnh sáng, khối, mảng và vẽ hình khối\nVẽ tĩnh vật và phác thảo ý tưởng",
        works: [
          { image: "/sketch-sculptures.jpg", artist: "Lê Thu Mây" },
          { image: "/student-art-1.png", artist: "Vũ Khánh Vy" },
          { image: "/student-art-2.png", artist: "Đặng Gia Huy" },
          { image: "/student-art-3.png", artist: "Bùi Thảo Nhi" },
          { image: "/student-art-4.png", artist: "Đỗ Tuấn Kiệt" },
        ],
      },
    ],
  },
  render: ({ puck, ...props }) => (
    <ExperienceCatalogClient {...props} isEditing={puck?.isEditing} />
  ),
};
