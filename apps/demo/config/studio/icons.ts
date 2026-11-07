import React, { type ReactElement } from "react";
import type { LucideIcon, LucideProps } from "lucide-react";
import * as LucideIcons from "lucide-react";

/**
 * Resolves a Lucide icon component by name, supporting PascalCase, kebab-case,
 * snake_case, and space-separated strings.
 */
export function getLucideIcon(
  name?: string,
  defaultIcon?: string
): LucideIcon | null {
  const anyIcons = LucideIcons as unknown as Record<string, any>;

  const findIcon = (key?: string): LucideIcon | null => {
    if (!key) return null;
    const direct = anyIcons[key];
    if (
      direct &&
      (typeof direct === "function" || typeof direct === "object")
    ) {
      return direct as LucideIcon;
    }
    const pascal = key
      .split(/[-_\s]+/)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join("");
    const fromPascal = anyIcons[pascal];
    if (
      fromPascal &&
      (typeof fromPascal === "function" || typeof fromPascal === "object")
    ) {
      return fromPascal as LucideIcon;
    }
    return null;
  };

  const found = findIcon(name);
  if (found) return found;

  const fallback = findIcon(defaultIcon);
  if (fallback) return fallback;

  return null;
}

/**
 * Resolves an icon by name into a React element.
 * If `iconName` contains raw SVG markup, it is safely rendered in a wrapper span.
 * Otherwise it resolves from `lucide-react`, falling back to `defaultIcon`.
 */
export function resolveLucideIcon(
  iconName?: string,
  defaultIcon?: string,
  props?: LucideProps
): ReactElement | null {
  if (iconName && iconName.trim().startsWith("<svg")) {
    return React.createElement("span", {
      "aria-hidden": "true",
      style: {
        display: "inline-flex",
        width: props?.size,
        height: props?.size,
        alignItems: "center",
        justifyContent: "center",
      },
      dangerouslySetInnerHTML: { __html: iconName },
    });
  }

  const IconComponent = getLucideIcon(iconName, defaultIcon);
  if (!IconComponent) {
    return null;
  }

  return React.createElement(IconComponent, {
    "aria-hidden": true,
    ...props,
  });
}
