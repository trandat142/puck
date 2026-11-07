"use client";

import React, { useEffect, useState } from "react";
import { Cta, Link } from "../components";
import type { SiteHeaderProps } from "./SiteHeader";
import { RegistrationModal } from "./RegistrationModal";

/**
 * Header with a hamburger menu on small screens. The CTA is rendered twice
 * (in the bar for desktop, inside the menu for mobile) and CSS shows one.
 */
export const SiteHeaderClient = ({
  brand,
  brandSuffix,
  brandHref,
  nav,
  ctaLabel,
  ctaHref,
  sticky,
  formCourses,
  editing,
}: SiteHeaderProps & { editing?: boolean }) => {
  const [open, setOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const close = () => setOpen(false);

  // The "#dang-ky" button opens the registration popup instead of scrolling.
  const opensForm = (ctaHref || "").startsWith("#dang-ky");
  const onCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (editing || !opensForm) return;
    event.preventDefault();
    setOpen(false);
    setFormOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`st-header${sticky ? " st-header--sticky" : ""}${
        open ? " is-menu-open" : ""
      }`}
      id="top"
    >
      <div className="st-wrap st-header__inner">
        <Link className="st-header__brand" href={brandHref} editing={editing}>
          {brand}
          {brandSuffix && <span>{brandSuffix}</span>}
        </Link>

        <nav
          id="st-header-menu"
          className={`st-header__nav${open ? " is-open" : ""}`}
          aria-label="Chính"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) close();
          }}
        >
          {nav.map((item, index) => (
            <Link
              key={`${item.label}-${index}`}
              className="st-header__link"
              href={item.href}
              editing={editing}
            >
              {item.label}
            </Link>
          ))}
          {ctaLabel && (
            <Cta
              href={ctaHref}
              variant="primary"
              className="st-header__cta st-header__cta--menu"
              editing={editing}
              onClick={onCtaClick}
            >
              {ctaLabel}
            </Cta>
          )}
        </nav>

        {ctaLabel && (
          <Cta
            href={ctaHref}
            variant="primary"
            className="st-header__cta st-header__cta--bar"
            editing={editing}
            onClick={onCtaClick}
          >
            {ctaLabel}
          </Cta>
        )}

        <button
          type="button"
          className="st-header__toggle"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          aria-controls="st-header-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <RegistrationModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        courses={formCourses}
        editing={editing}
      />
    </header>
  );
};
