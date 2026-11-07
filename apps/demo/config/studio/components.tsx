import React, { ReactNode } from "react";

/** Shared layout primitives for the studio landing blocks. */
export const Swatches = () => (
  <span className="st-swatches" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
);

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="st-eyebrow">
    <Swatches />
    {children}
  </p>
);

export const Section = ({
  id,
  tone,
  tight,
  className,
  children,
}: {
  id?: string;
  tone?: "paper" | "deep";
  tight?: boolean;
  className?: string;
  children: ReactNode;
}) => (
  <section
    id={id || undefined}
    className={[
      "st-sec",
      tight ? "st-sec--tight" : "",
      tone ? `st-sec--${tone}` : "",
      className || "",
    ]
      .filter(Boolean)
      .join(" ")}
  >
    <div className="st-wrap">{children}</div>
  </section>
);

export const SectionHead = ({
  eyebrow,
  title,
  lede,
  aside,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  aside?: ReactNode;
}) => (
  <div className="st-curriculum__head">
    <div>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="st-h2">{title}</h2>
    </div>
    <div>
      {lede && (
        <p className="st-lede" style={{ marginTop: 0 }}>
          {lede}
        </p>
      )}
      {aside}
    </div>
  </div>
);

/**
 * Anchor that stays inert while the page is being edited.
 *
 * Without this, clicking any link inside the editor iframe navigates the
 * preview document away from `about:srcdoc` and the canvas dies.
 */
export const Link = ({
  href,
  editing,
  className,
  onClick,
  children,
}: {
  href: string;
  editing?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
}) => (
  <a
    className={className}
    href={editing ? undefined : href || "#"}
    tabIndex={editing ? -1 : undefined}
    onClick={onClick}
  >
    {children}
  </a>
);

export const Cta = ({
  href,
  variant = "primary",
  className,
  editing,
  onClick,
  children,
}: {
  href: string;
  variant?: "primary" | "secondary" | "light" | "on-ink";
  className?: string;
  editing?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
}) => (
  <Link
    href={href}
    editing={editing}
    onClick={onClick}
    className={["st-btn", `st-btn--${variant}`, className || ""]
      .filter(Boolean)
      .join(" ")}
  >
    {children}
  </Link>
);

export const splitLines = (value?: string) =>
  (value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

/** Adds an optional `anchor` field so the header nav can deep-link a section. */
export const anchorField = {
  type: "text" as const,
  label: "Anchor id",
};
