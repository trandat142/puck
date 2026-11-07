"use client";

/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { TeacherItem } from "./TeacherSlider";
import { Reveal } from "../Reveal";

/**
 * Teacher row: portraits side by side in one horizontal row, staggered tops,
 * a name caption above each photo, and role and bio below it.
 */
export const TeacherSliderClient = ({ items }: { items: TeacherItem[] }) => {
  const list = (items || []).filter((t) => t && (t.name || t.photo));
  if (list.length === 0) return null;

  return (
    <div className="st-teacher-row">
      {list.map((t, i) => (
        <Reveal
          as="article"
          key={`${t.name}-${i}`}
          className="st-teacher-card"
          delay={i * 0.12}
        >
          {t.name && <span className="st-teacher-card__caption">{t.name}</span>}
          <div className="st-teacher-card__copy">
            {t.role && <span className="st-teacher-card__role">{t.role}</span>}
          </div>
          <div className="st-teacher-card__media">
            {t.photo ? (
              <img src={t.photo} alt={t.name} />
            ) : (
              <div className="st-placeholder" role="img" aria-label={t.name} />
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
};
