"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Section, splitLines } from "../components";
import type {
  CourseInfo,
  CourseWork,
  ExperienceCatalogProps,
} from "./ExperienceCatalog";

/**
 * In the editor Puck swaps inline-editable text for a React element, so only
 * use a value as plain text (alt, aria-label) when it really is a string.
 */
const plainText = (value: unknown, fallback: string) =>
  typeof value === "string" && value ? value : fallback;

const norm = (v?: string) => (v ?? "").trim().toLowerCase();

const isAllCategory = (cat: string) => {
  const n = norm(cat);
  return n === "tất cả" || n === "all" || n === "tat ca";
};

type Tab = { name: string; course?: CourseInfo; works: CourseWork[] };

/**
 * One tab per course, each carrying its own artworks. Pages saved before
 * courses owned their artworks have tab names in `categories` and artworks in
 * `items`; fold those in so they keep rendering.
 */
const buildTabs = ({ courses, categories, items }: ExperienceCatalogProps) => {
  const tabs: Tab[] = [];
  const find = (name: string) => tabs.find((t) => norm(t.name) === norm(name));

  for (const name of splitLines(categories ?? "")) {
    if (!find(name)) tabs.push({ name, works: [] });
  }
  for (const course of courses ?? []) {
    const name = course.name?.trim();
    if (!name) continue;
    const tab = find(name);
    if (tab) {
      tab.course = course;
      tab.name = name;
      tab.works.push(...(course.works ?? []));
    } else {
      tabs.push({ name, course, works: [...(course.works ?? [])] });
    }
  }
  // Legacy `items` are only a fallback for pages that predate `courses`;
  // once courses exist they own the artworks, and stale items would add
  // placeholder images to matching tabs.
  const hasCourses = tabs.some((t) => t.course);
  for (const item of hasCourses ? [] : (items ?? [])) {
    find(item.category)?.works.push({
      image: item.image1,
      artist: item.artist,
    });
  }

  return tabs.length > 0 ? tabs : [{ name: "Tất cả", works: [] }];
};

/** Full-size preview of the works in the current tab. */
const Lightbox = ({
  works,
  index,
  label,
  onChange,
  onClose,
}: {
  works: CourseWork[];
  index: number;
  label: string;
  onChange: (next: number) => void;
  onClose: () => void;
}) => {
  const work = works[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = works.length;

  const step = useCallback(
    (delta: number) => onChange((index + delta + count) % count),
    [index, count, onChange]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, step]);

  if (!work?.image) return null;

  return (
    <div
      className="st-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={plainText(work.artist, label)}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        className="st-lightbox__close"
        aria-label="Đóng"
        onClick={onClose}
      >
        ×
      </button>
      {count > 1 && (
        <>
          <button
            type="button"
            className="st-lightbox__nav st-lightbox__nav--prev"
            aria-label="Ảnh trước"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="st-lightbox__nav st-lightbox__nav--next"
            aria-label="Ảnh sau"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            ›
          </button>
        </>
      )}
      <figure
        className="st-lightbox__figure"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={work.image} alt={plainText(work.artist, label)} />
        {(work.artist || count > 1) && (
          <figcaption>
            {work.artist}
            {count > 1 && (
              <span>
                {index + 1} / {count}
              </span>
            )}
          </figcaption>
        )}
      </figure>
    </div>
  );
};

export const ExperienceCatalogClient = (
  props: ExperienceCatalogProps & { isEditing?: boolean }
) => {
  const { anchor, isEditing } = props;

  const tabs = buildTabs(props);
  const [activeName, setActiveName] = useState<string>(tabs[0].name);
  const [preview, setPreview] = useState<number | null>(null);

  const currentTab = tabs.find((t) => t.name === activeName) ?? tabs[0];
  const currentCategory = currentTab.name;
  const activeCourse = currentTab.course;
  const works = isAllCategory(currentCategory)
    ? tabs.flatMap((t) => t.works)
    : currentTab.works;

  return (
    <Section id={anchor} tight className="st-catalog-section">
      <MotionConfig reducedMotion="user">
        <div className="st-catalog">
          {tabs.length > 1 && (
            <div
              className="st-catalog__filter st-pill-list"
              role="tablist"
              aria-label="Bộ lọc khóa học"
            >
              {tabs.map(({ name: cat }) => {
                const isActive = cat === currentCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`st-pill ${isActive ? "st-pill--active" : ""}`}
                    onClick={() => {
                      setActiveName(cat);
                      setPreview(null);
                    }}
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
                      <dd className="st-courses__price">
                        {activeCourse.price}
                      </dd>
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

          {works.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "48px 0",
                color: "var(--st-muted)",
              }}
            >
              <p>Chưa có tác phẩm nào trong khóa này.</p>
            </div>
          ) : (
            <motion.div
              key={`grid-${currentCategory}`}
              className="st-catalog__grid"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {works.map((work, index) => (
                <motion.article
                  className="st-catalog__card"
                  key={`${work.image}-${index}`}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {work.image ? (
                    <motion.img
                      src={work.image}
                      alt={plainText(work.artist, currentCategory)}
                      className="st-catalog__image"
                      style={
                        work.ratio ? { aspectRatio: work.ratio } : undefined
                      }
                      loading="lazy"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : (
                    <div
                      className="st-catalog__image st-placeholder"
                      role="img"
                      aria-label={plainText(work.artist, currentCategory)}
                    />
                  )}

                  <div className="st-catalog__body">
                    {work.artist && (
                      <h3 className="st-catalog__title">{work.artist}</h3>
                    )}
                  </div>

                  {work.image && !isEditing && (
                    <button
                      type="button"
                      className="st-catalog__open"
                      aria-label={`Xem ảnh lớn${
                        work.artist ? `: ${work.artist}` : ""
                      }`}
                      onClick={() => setPreview(index)}
                    />
                  )}
                </motion.article>
              ))}
            </motion.div>
          )}

          {preview !== null && works[preview] && (
            <Lightbox
              works={works}
              index={preview}
              label={currentCategory}
              onChange={setPreview}
              onClose={() => setPreview(null)}
            />
          )}
        </div>
      </MotionConfig>
    </Section>
  );
};
