import type { Components, RootProps, UserData } from "./types";
import { conf } from "./index";

/**
 * Seed page used for `/` before anything is published, and as the starting
 * point for a brand-new page in the editor.
 *
 * Content is derived from each block's `defaultProps` so there is exactly one
 * source of truth for placeholder copy.
 */
const BLOCK_ORDER: (keyof Components)[] = [
  "AnnouncementBar",
  "SiteHeader",
  "Hero",
  "ValueStrip",
  "ScenicBanner",
  "ExperienceCatalog",
  "VisitInfo",
  "LeadForm",
  "CommunityShare",
  "Faq",
  "SiteFooter",
];

const buildContent = (): UserData["content"] =>
  BLOCK_ORDER.map((type) => ({
    type,
    props: {
      ...(conf.components[type]?.defaultProps ?? {}),
      id: `${type}-seed`,
    },
  })) as UserData["content"];

const rootDefaults = (conf.root?.defaultProps ?? {}) as RootProps;

const buildRoot = (): UserData["root"] => ({
  props: {
    title: rootDefaults.title ?? "",
    description: rootDefaults.description ?? "",
  },
});

export const homeData: UserData = {
  root: buildRoot(),
  content: buildContent(),
};

export const initialData: Record<string, UserData> = {
  "/": homeData,
};

export const getInitialData = (path: string) => initialData[path] ?? homeData;

/** Data payload used when the editor opens a page that has not been saved yet. */
export const emptyData: UserData = {
  root: buildRoot(),
  content: [],
};
