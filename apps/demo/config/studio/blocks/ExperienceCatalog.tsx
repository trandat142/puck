"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import type { ComponentConfig } from "@/core/types";
import { Clock, Users } from "lucide-react";
import { Cta, Eyebrow, Section, splitLines } from "../components";
import { imageField } from "../fields/imageField";

export type ExperienceItem = {
  category: string;
  title: string;
  description: string;
  image1: string;
  image2: string;
  image3: string;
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
  items: ExperienceItem[];
};

const isAllCategory = (cat: string) => {
  const norm = cat.trim().toLowerCase();
  return norm === "tất cả" || norm === "all" || norm === "tat ca";
};

const ExperienceCatalogContent = (
  props: ExperienceCatalogProps & { puck?: { isEditing?: boolean } }
) => {
  const { anchor, eyebrow, title, lede, categories, items = [], puck } = props;

  const categoryList = splitLines(categories);
  const effectiveCategories =
    categoryList.length > 0 ? categoryList : ["Tất cả"];

  const [activeCategory, setActiveCategory] = useState<string>(
    effectiveCategories[0] || "Tất cả"
  );

  const currentCategory = effectiveCategories.includes(activeCategory)
    ? activeCategory
    : effectiveCategories[0] || "Tất cả";

  const filteredItems = (items || []).filter((item) => {
    if (isAllCategory(currentCategory)) {
      return true;
    }
    return (
      item.category?.trim().toLowerCase() ===
      currentCategory.trim().toLowerCase()
    );
  });

  return (
    <Section id={anchor}>
      <div className="st-catalog">
        <header className="st-catalog__header">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {title && <h2 className="st-h2">{title}</h2>}
          {lede && (
            <p className="st-lede" style={{ marginInline: "auto" }}>
              {lede}
            </p>
          )}
        </header>

        {effectiveCategories.length > 1 && (
          <div
            className="st-catalog__filter st-pill-list"
            role="tablist"
            aria-label="Bộ lọc trải nghiệm"
          >
            {effectiveCategories.map((cat) => {
              const isActive = cat === currentCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`st-pill ${isActive ? "st-pill--active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {filteredItems.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "48px 0",
              color: "var(--st-muted)",
            }}
          >
            <p>Chưa có trải nghiệm nào trong danh mục này.</p>
          </div>
        ) : (
          <div className="st-catalog__grid">
            {filteredItems.map((item, index) => {
              const images = [item.image1, item.image2, item.image3];
              return (
                <article
                  className="st-catalog__card"
                  key={`${item.title}-${index}`}
                >
                  <div className="st-catalog__images">
                    {images.map((imgSrc, imgIndex) => (
                      <div className="st-catalog__image-wrap" key={imgIndex}>
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={`${item.title} - ảnh ${imgIndex + 1}`}
                            className="st-catalog__image"
                            loading="lazy"
                          />
                        ) : (
                          <div
                            className="st-catalog__image"
                            style={{
                              background: "var(--st-sand)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "var(--st-muted)",
                              fontSize: "12px",
                            }}
                            aria-hidden="true"
                          >
                            <span>Ảnh {imgIndex + 1}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="st-catalog__body">
                    {item.category && (
                      <span className="st-catalog__category">
                        {item.category}
                      </span>
                    )}

                    <h3 className="st-catalog__title">{item.title}</h3>

                    {item.description && (
                      <p className="st-catalog__desc">{item.description}</p>
                    )}

                    <div className="st-catalog__meta">
                      <div className="st-badge-row">
                        {item.duration && (
                          <span className="st-badge">
                            <span
                              className="st-badge__icon"
                              aria-hidden="true"
                            >
                              <Clock size={13} strokeWidth={2} />
                            </span>
                            {item.duration}
                          </span>
                        )}
                        {item.capacity && (
                          <span className="st-badge">
                            <span
                              className="st-badge__icon"
                              aria-hidden="true"
                            >
                              <Users size={13} strokeWidth={2} />
                            </span>
                            {item.capacity}
                          </span>
                        )}
                      </div>

                      <div className="st-catalog__footer">
                        {item.price && (
                          <span className="st-catalog__price">
                            {item.price}
                          </span>
                        )}
                        <Cta
                          href={item.ctaHref || "#dat-cho"}
                          variant="primary"
                          className="st-btn--accent"
                          editing={puck?.isEditing}
                        >
                          {item.ctaLabel || "Chi tiết & Đặt chỗ"}
                        </Cta>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
};

export const ExperienceCatalog: ComponentConfig<ExperienceCatalogProps> = {
  label: "Danh mục trải nghiệm",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả ngắn" },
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
        ctaHref: "#dat-cho",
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
    categories:
      "Tất cả\nSơn dầu & Acrylic\nMàu nước\nWorkshop cuối tuần\nKhóa nền tảng",
    items: [
      {
        category: "Sơn dầu & Acrylic",
        title: "Trải nghiệm Vẽ Tranh Sơn Dầu & Acrylic",
        description:
          "Tự tay pha màu, cảm nhận độ dày của từng vệt sơn dầu hoặc acrylic trên toan canvas. Mang về một bức tranh khổ 30×40 đóng khung trang trọng.",
        image1: "/hero-illustration.jpg",
        image2: "/hero-illustration.jpg",
        image3: "/hero-illustration.jpg",
        duration: "2.5 giờ",
        capacity: "4–8 người",
        price: "Từ 350.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dat-cho",
      },
      {
        category: "Màu nước",
        title: "Trải nghiệm Màu Nước Trong Trẻo",
        description:
          "Kỹ thuật loang nước ướt trên ướt, kiểm soát sắc độ và vẽ phong cảnh phố cổ Hà Nội hoặc tĩnh vật hoa lá thanh khiết.",
        image1: "/hero-illustration.jpg",
        image2: "/hero-illustration.jpg",
        image3: "/hero-illustration.jpg",
        duration: "2 giờ",
        capacity: "4–8 người",
        price: "Từ 280.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dat-cho",
      },
      {
        category: "Workshop cuối tuần",
        title: "Workshop Cuối Tuần: Vẽ Nón Lá & Quạt Giấy",
        description:
          "Sáng tạo hoa văn truyền thống trên chất liệu nón lá làng Chuông hoặc quạt giấy Chàng Sơn. Món quà kỷ niệm mang đậm dấu ấn Hà thành.",
        image1: "/hero-illustration.jpg",
        image2: "/hero-illustration.jpg",
        image3: "/hero-illustration.jpg",
        duration: "2 giờ",
        capacity: "6–10 người",
        price: "Từ 250.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dat-cho",
      },
      {
        category: "Khóa nền tảng",
        title: "Khóa Hội Họa Nền Tảng 8 Buổi",
        description:
          "Lộ trình bài bản từ phác thảo hình họa, giải phẫu ánh sáng đến làm chủ màu sắc. Dành cho người muốn tự tin sáng tác độc lập.",
        image1: "/hero-illustration.jpg",
        image2: "/hero-illustration.jpg",
        image3: "/hero-illustration.jpg",
        duration: "8 buổi (16h)",
        capacity: "Tối đa 8 người",
        price: "2.400.000 VNĐ",
        ctaLabel: "Chi tiết & Đặt chỗ",
        ctaHref: "#dat-cho",
      },
    ],
  },
  render: (props) => <ExperienceCatalogContent {...props} />,
};
