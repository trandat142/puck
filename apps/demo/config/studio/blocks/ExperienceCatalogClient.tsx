"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Section, splitLines } from "../components";
import type { ExperienceCatalogProps } from "./ExperienceCatalog";

const isAllCategory = (cat: string) => {
  const norm = cat.trim().toLowerCase();
  return norm === "tất cả" || norm === "all" || norm === "tat ca";
};

export const ExperienceCatalogClient = (
  props: ExperienceCatalogProps & { isEditing?: boolean }
) => {
  const { anchor, categories, courses = [], items = [] } = props;

  const categoryList = splitLines(categories);
  const effectiveCategories =
    categoryList.length > 0 ? categoryList : ["Tất cả"];

  const [activeCategory, setActiveCategory] = useState<string>(
    effectiveCategories[0] || "Tất cả"
  );

  const currentCategory = effectiveCategories.includes(activeCategory)
    ? activeCategory
    : effectiveCategories[0] || "Tất cả";

  const activeCourse = (courses || []).find(
    (c) => c.name?.trim().toLowerCase() === currentCategory.trim().toLowerCase()
  );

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
    <Section id={anchor} tight className="st-catalog-section">
      <MotionConfig reducedMotion="user">
        <div className="st-catalog">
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

          {activeCourse && (
            <motion.div
              key={`course-${activeCourse.name}`}
              className="st-catalog__course"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="st-catalog__course-body">
                <dl className="st-courses__facts">
                  {activeCourse.sessions && (
                    <div>
                      <dt>Số buổi</dt>
                      <dd>{activeCourse.sessions}</dd>
                    </div>
                  )}
                  {activeCourse.teacher && (
                    <div>
                      <dt>Giáo viên</dt>
                      <dd>{activeCourse.teacher}</dd>
                    </div>
                  )}
                  {activeCourse.schedule && (
                    <div>
                      <dt>Thời gian</dt>
                      <dd>{activeCourse.schedule}</dd>
                    </div>
                  )}
                  {activeCourse.capacity && (
                    <div>
                      <dt>Sĩ số</dt>
                      <dd>{activeCourse.capacity}</dd>
                    </div>
                  )}
                  {activeCourse.price && (
                    <div>
                      <dt>Học phí</dt>
                      <dd className="st-courses__price">{activeCourse.price}</dd>
                    </div>
                  )}
                </dl>
                <div className="st-catalog__course-lists">
                  {activeCourse.audience && (
                    <div className="st-courses__list">
                      <h4>Dành cho</h4>
                      <ul>
                        {splitLines(activeCourse.audience).map((l, i) => (
                          <li key={`a-${i}`}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {activeCourse.program && (
                    <div className="st-courses__list">
                      <h4>Bạn sẽ học</h4>
                      <ul>
                        {splitLines(activeCourse.program).map((l, i) => (
                          <li key={`p-${i}`}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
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
            <motion.div
              key={`grid-${currentCategory}`}
              className="st-catalog__grid"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {filteredItems.map((item, index) => (
                <motion.article
                  className="st-catalog__card"
                  key={`${item.title}-${index}`}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {item.image1 ? (
                    <motion.img
                      src={item.image1}
                      alt={item.title}
                      className="st-catalog__image"
                      loading="lazy"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : (
                    <div
                      className="st-catalog__image st-placeholder"
                      role="img"
                      aria-label={item.title}
                    />
                  )}

                  <div className="st-catalog__body">
                    {item.artist && (
                      <h3 className="st-catalog__title">{item.artist}</h3>
                    )}
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </div>
      </MotionConfig>
    </Section>
  );
};
