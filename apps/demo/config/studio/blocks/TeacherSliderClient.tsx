"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import type { TeacherItem } from "./TeacherSlider";

/**
 * Teacher carousel: 3 cards per row on desktop, 2 on tablet, 1 on mobile.
 * Text sits on top of each portrait. Advances one card every 6s and pauses on hover.
 */
export const TeacherSliderClient = ({ items }: { items: TeacherItem[] }) => {
  const list = (items || []).filter((t) => t && (t.name || t.photo));
  const count = list.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const perView = 3;
  const maxIndex = Math.max(0, count - perView);

  useEffect(() => {
    if (maxIndex === 0 || paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 6000);
    return () => window.clearInterval(id);
  }, [maxIndex, paused]);

  if (count === 0) return null;

  const current = Math.min(index, maxIndex);
  const go = (n: number) => setIndex(Math.max(0, Math.min(maxIndex, n)));

  return (
    <div
      className="st-teacher-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="st-teacher-carousel__viewport">
        <div
          className="st-teacher-carousel__track"
          style={{ transform: `translateX(-${current * (100 / perView)}%)` }}
        >
          {list.map((t, i) => (
            <article key={`${t.name}-${i}`} className="st-teacher-card">
              <div className="st-teacher-card__frame">
              <div className="st-teacher-card__media">
                {t.photo ? (
                  <img src={t.photo} alt={t.name} />
                ) : (
                  <div className="st-placeholder" role="img" aria-label={t.name} />
                )}
              </div>
              <div className="st-teacher-card__copy">
                {t.role && <span className="st-teacher-card__role">{t.role}</span>}
                {t.name && <h3 className="st-teacher-card__name">{t.name}</h3>}
                {t.bio && <p className="st-teacher-card__bio">{t.bio}</p>}
                {t.linkLabel && (
                  <a className="st-teacher-card__link" href={t.linkHref || "#"}>
                    {t.linkLabel} <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {maxIndex > 0 && (
        <div className="st-teacher-carousel__controls">
          <button
            type="button"
            className="st-teacher-carousel__nav"
            aria-label="Giảng viên trước"
            onClick={() => go(current - 1)}
            disabled={current === 0}
          >
            ←
          </button>
          <div className="st-teacher-carousel__dots">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                className={`st-teacher-carousel__dot${i === current ? " is-active" : ""}`}
                aria-label={`Vị trí ${i + 1}`}
                aria-current={i === current}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="st-teacher-carousel__nav"
            aria-label="Giảng viên tiếp theo"
            onClick={() => go(current + 1)}
            disabled={current >= maxIndex}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
};
