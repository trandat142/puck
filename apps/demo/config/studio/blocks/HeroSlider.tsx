"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";

export type HeroSlide = { image: string; imageAlt: string };

/**
 * Full-view image slider. Advances every 6s, pauses on hover, and does not
 * auto-advance when the visitor asks for reduced motion.
 */
export const HeroSlider = ({ slides }: { slides: HeroSlide[] }) => {
  const list = (slides || []).filter((s) => s && s.image);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = list.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 6000);
    return () => window.clearInterval(id);
  }, [count, paused]);

  if (count === 0) {
    return (
      <div className="st-hero-full__image st-placeholder" role="img" aria-label="Ảnh full-view" />
    );
  }

  const current = Math.min(index, count - 1);
  const go = (n: number) => setIndex((current + n + count) % count);

  return (
    <div
      className="st-hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {list.map((s, i) => (
        <img
          key={`${s.image}-${i}`}
          className={`st-hero-slider__slide${i === current ? " is-active" : ""}`}
          src={s.image}
          alt={s.imageAlt || ""}
          aria-hidden={i !== current}
        />
      ))}
      {count > 1 && (
        <>
          <button
            type="button"
            className="st-hero-slider__nav st-hero-slider__nav--prev"
            aria-label="Ảnh trước"
            onClick={() => go(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="st-hero-slider__nav st-hero-slider__nav--next"
            aria-label="Ảnh tiếp theo"
            onClick={() => go(1)}
          >
            →
          </button>
          <div className="st-hero-slider__dots">
            {list.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`st-hero-slider__dot${i === current ? " is-active" : ""}`}
                aria-label={`Ảnh ${i + 1}`}
                aria-current={i === current}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
