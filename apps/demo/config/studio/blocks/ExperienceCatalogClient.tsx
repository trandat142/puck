"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { Clock, Users } from "lucide-react";
import { Cta, Eyebrow, Section, splitLines } from "../components";
import type { ExperienceCatalogProps } from "./ExperienceCatalog";

const isAllCategory = (cat: string) => {
  const norm = cat.trim().toLowerCase();
  return norm === "tất cả" || norm === "all" || norm === "tat ca";
};

export const ExperienceCatalogClient = (
  props: ExperienceCatalogProps & { isEditing?: boolean }
) => {
  const {
    anchor,
    eyebrow,
    title,
    lede,
    categories,
    columns = "1",
    imageRatio = "3:4",
    items = [],
    isEditing,
  } = props;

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
      <div
        className={[
          "st-catalog",
          `st-catalog--cols-${columns || "1"}`,
          `st-catalog--ratio-${(imageRatio || "3:4").replace(":", "-")}`,
        ]
          .filter(Boolean)
          .join(" ")}
      >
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
              const cardRatioClass = item.imageRatio
                ? `st-catalog__card--ratio-${item.imageRatio.replace(":", "-")}`
                : "";
              return (
                <article
                  className={`st-catalog__card ${cardRatioClass}`}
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
                          href={item.ctaHref || "#dang-ky"}
                          variant="primary"
                          className="st-btn--accent"
                          editing={isEditing}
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
