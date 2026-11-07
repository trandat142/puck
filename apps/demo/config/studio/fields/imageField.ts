import type { CustomField } from "@/core/types";

import { ImageUpload } from "./ImageUpload";

/**
 * Custom field definition for every image prop.
 *
 * Uploads go to `/api/upload`, which stores the file under `.data/uploads`
 * and serves it through `/api/uploads/<name>`.
 *
 * This module is intentionally server-safe: it only stores a reference to the
 * client component, it never calls it. That keeps the config importable from
 * React Server Components.
 */
export const imageField = (label?: string): CustomField<string> => ({
  type: "custom",
  label,
  render: ImageUpload,
});
