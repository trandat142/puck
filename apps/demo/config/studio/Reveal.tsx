"use client";

import React from "react";
import { MotionConfig, motion } from "motion/react";

const tags = {
  div: motion.div,
  article: motion.article,
  blockquote: motion.blockquote,
  section: motion.section,
} as const;

/**
 * Fades and lifts its content into place once it scrolls into view.
 *
 * `reducedMotion="user"` drops the movement for visitors who ask for less
 * motion, leaving only a plain fade.
 */
export const Reveal = ({
  as = "div",
  children,
  className,
  style,
  delay = 0,
  y = 16,
}: {
  as?: keyof typeof tags;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  y?: number;
}) => {
  const Tag = tags[as];

  return (
    <MotionConfig reducedMotion="user">
      <Tag
        className={className}
        style={style}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
};
