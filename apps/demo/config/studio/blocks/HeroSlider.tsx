"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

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
      <div
        className="st-hero-full__image st-placeholder"
        role="img"
        aria-label="Ảnh full-view"
      />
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
      <MotionConfig reducedMotion="user">
        {/* The incoming slide fades in on top while the old one stays put until
            it is covered, so the background never shows through mid-fade. */}
        <AnimatePresence initial={false}>
          <motion.img
            key={`${list[current].image}-${current}`}
            className="st-hero-slider__slide"
            src={list[current].image}
            alt={list[current].imageAlt || ""}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: {
                opacity: { duration: 0.9, ease: "easeOut" },
                scale: { duration: 7, ease: "linear" },
              },
            }}
            exit={{ opacity: 1, transition: { duration: 0.9 } }}
          />
        </AnimatePresence>
      </MotionConfig>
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
                className={`st-hero-slider__dot${
                  i === current ? " is-active" : ""
                }`}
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
