import React from "react";
import type { ComponentConfig } from "@/core/types";
import { imageField } from "../fields/imageField";
import { ExperienceCatalogClient } from "./ExperienceCatalogClient";

export type ExperienceItem = {
  category: string;
  title: string;
  description: string;
  image1: string;
  image2: string;
  image3: string;
  imageRatio?: "3:4" | "2:3" | "4:5" | "1:1";
  duration: string;
  capacity: string;
  price: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export type ExperienceCatalogProps = {
  anchor?: string;
  eyebrow: string;
  title: string;
  lede: string;
  categories: string;
  columns?: "1" | "2";
  imageRatio?: "3:4" | "2:3" | "4:5" | "1:1";
  items: ExperienceItem[];
};

export const ExperienceCatalog: ComponentConfig<ExperienceCatalogProps> = {
  label: "Danh mục trải nghiệm",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả ngắn" },
    columns: {
      type: "radio",
      label: "Bố cục cột",
      options: [
        { label: "1 cột (To lớn chuẩn WELLO)", value: "1" },
        { label: "2 cột (Lưới song song)", value: "2" },
      ],
    },
    imageRatio: {
      type: "select",
      label: "Tỉ lệ ảnh mặc định",
      options: [
        { label: "3:4 (Dọc chuẩn Editorial)", value: "3:4" },
        { label: "2:3 (Dọc cao / Poster)", value: "2:3" },
        { label: "4:5 (Dọc vừa)", value: "4:5" },
        { label: "1:1 (Vuông)", value: "1:1" },
      ],
    },
    categories: {
      type: "textarea",
      label: "Danh mục lọc (mỗi dòng một mục)",
    },
    items: {
      type: "array",
      label: "Các trải nghiệm",
      getItemSummary: (item, index) =>
        item.title || `Trải nghiệm ${(index ?? 0) + 1}`,
      defaultItemProps: {
        category: "Sơn dầu & Acrylic",
        title: "Trải nghiệm mới",
        description: "Mô tả trải nghiệm...",
        image1: "/hero-illustration.jpg",
        image2: "/hero-illustration.jpg",
        image3: "/hero-illustration.jpg",
        duration: "2.5 giờ",
        capacity: "4–8 người",
        price: "Từ 350.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dang-ky",
      },
      arrayFields: {
        category: {
          type: "text",
          contentEditable: true,
          label: "Danh mục / Thể loại",
        },
        title: {
          type: "text",
          contentEditable: true,
          label: "Tên trải nghiệm",
        },
        description: {
          type: "textarea",
          contentEditable: true,
          label: "Mô tả",
        },
        image1: imageField("Ảnh 1 (Trái)"),
        image2: imageField("Ảnh 2 (Giữa)"),
        image3: imageField("Ảnh 3 (Phải)"),
        imageRatio: {
          type: "select",
          label: "Tỉ lệ ảnh thẻ này (tùy chọn)",
          options: [
            { label: "Theo tỉ lệ chung", value: "" },
            { label: "3:4 (Dọc chuẩn)", value: "3:4" },
            { label: "2:3 (Dọc cao)", value: "2:3" },
            { label: "4:5 (Dọc vừa)", value: "4:5" },
            { label: "1:1 (Vuông)", value: "1:1" },
          ],
        },
        duration: {
          type: "text",
          contentEditable: true,
          label: "Thời lượng (vd: 2.5 giờ)",
        },
        capacity: {
          type: "text",
          contentEditable: true,
          label: "Sĩ số (vd: 4–8 người)",
        },
        price: {
          type: "text",
          contentEditable: true,
          label: "Mức phí (vd: Từ 350.000 VNĐ)",
        },
        ctaLabel: {
          type: "text",
          contentEditable: true,
          label: "Nhãn nút bấm",
        },
        ctaHref: {
          type: "text",
          label: "Link nút bấm",
        },
      },
    },
  },
  defaultProps: {
    anchor: "trai-nghiem",
    eyebrow: "CÁC TRẢI NGHIỆM TẠI XƯỞNG",
    title: "Chọn một trải nghiệm và biến nó thành một phần ký ức Hà Nội",
    lede: "Mỗi buổi trải nghiệm được thiết kế trọn gói từ dụng cụ, hướng dẫn chi tiết đến đóng khung tranh mang về.",
    columns: "1",
    imageRatio: "3:4",
    categories:
      "Tất cả\nSơn dầu & Acrylic\nMàu nước\nWorkshop cuối tuần\nKhóa nền tảng",
    items: [
      {
        category: "Sơn dầu & Acrylic",
        title: "Trải nghiệm Vẽ Tranh Sơn Dầu & Acrylic",
        description:
          "Tự tay pha màu, cảm nhận độ dày của từng vệt sơn dầu hoặc acrylic trên toan canvas. Mang về một bức tranh khổ 30×40 đóng khung trang trọng.",
        image1: "/oil-painting-easel.jpg",
        image2: "/still-life-wine.jpg",
        image3: "/hero-illustration.jpg",
        imageRatio: "3:4",
        duration: "2.5 giờ",
        capacity: "4–8 người",
        price: "Từ 350.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dang-ky",
      },
      {
        category: "Màu nước",
        title: "Trải nghiệm Màu Nước Trong Trẻo",
        description:
          "Kỹ thuật loang nước ướt trên ướt, kiểm soát sắc độ và vẽ phong cảnh phố cổ Hà Nội hoặc tĩnh vật hoa lá thanh khiết.",
        image1: "/hanoi-street.jpg",
        image2: "/city-rain-illustration.jpg",
        image3: "/hero-illustration.jpg",
        imageRatio: "2:3",
        duration: "2 giờ",
        capacity: "4–8 người",
        price: "Từ 280.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dang-ky",
      },
      {
        category: "Workshop cuối tuần",
        title: "Workshop Cuối Tuần: Vẽ Nón Lá & Quạt Giấy",
        description:
          "Sáng tạo hoa văn truyền thống trên chất liệu nón lá làng Chuông hoặc quạt giấy Chàng Sơn. Món quà kỷ niệm mang đậm dấu ấn Hà thành.",
        image1: "/illustration-mario.jpg",
        image2: "/city-rain-illustration.jpg",
        image3: "/hanoi-street.jpg",
        imageRatio: "3:4",
        duration: "2 giờ",
        capacity: "6–10 người",
        price: "Từ 250.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dang-ky",
      },
      {
        category: "Khóa nền tảng",
        title: "Khóa Hội Họa Nền Tảng 8 Buổi",
        description:
          "Lộ trình bài bản từ phác thảo hình họa, giải phẫu ánh sáng đến làm chủ màu sắc. Dành cho người muốn tự tin sáng tác độc lập.",
        image1: "/sketch-sculptures.jpg",
        image2: "/still-life-wine.jpg",
        image3: "/oil-painting-easel.jpg",
        imageRatio: "4:5",
        duration: "8 buổi (16h)",
        capacity: "Tối đa 8 người",
        price: "2.400.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dang-ky",
      },
    ],
  },
  render: ({ puck, ...props }) => (
    <ExperienceCatalogClient {...props} isEditing={puck?.isEditing} />
  ),
};
