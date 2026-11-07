"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { Eyebrow, Section, splitLines } from "../components";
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
    imageRatio = "3:4",
    items = [],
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

  const ratio = (imageRatio || "3:4").replace(":", " / ");

  return (
    <Section id={anchor}>
      <div className="st-catalog">
        <header className="st-catalog__header">
          <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && <h2 className="st-h2">{title}</h2>}
          </div>
        </header>
        {lede && <p className="st-catalog__lede">{lede}</p>}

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
            {filteredItems.map((item, index) => (
              <article
                className="st-catalog__card"
                key={`${item.title}-${index}`}
              >
                {item.image1 ? (
                  <img
                    src={item.image1}
                    alt={item.title}
                    className="st-catalog__image"
                    style={{ aspectRatio: ratio }}
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="st-catalog__image st-placeholder"
                    style={{ aspectRatio: ratio }}
                    role="img"
                    aria-label={item.title}
                  />
                )}

                <div className="st-catalog__body">
                  {item.category && (
                    <span className="st-catalog__category">
                      {item.category}
                    </span>
                  )}
                  <h3 className="st-catalog__title">{item.title}</h3>
                  {item.price && (
                    <span className="st-catalog__price">{item.price}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
};
