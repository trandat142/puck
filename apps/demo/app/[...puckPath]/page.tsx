import "@/core/styles.css";

import type { Config, Data } from "@/core";
import { Render, resolveAllData } from "@/core/bundle/rsc";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import config from "../../config";
import { emptyData, homeData } from "../../config/studio/initial-data";
import type {
  Components,
  RootProps,
  UserData,
} from "../../config/studio/types";
import { getPage } from "../../lib/pages";
import resolvePuckPath from "../../lib/resolve-puck-path";
import { Client } from "./client";

// The page reads the JSON store on each request, so publishing is visible
// immediately without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ puckPath: string[] }>;
}): Promise<Metadata> {
  const { puckPath = [] } = await params;
  const { isEdit, path } = resolvePuckPath(puckPath);

  if (isEdit) return { title: `Chỉnh sửa: ${path || "/"}` };

  const data = (await getPage(path)) || (path === "/" ? homeData : null);
  const props = data?.root?.props as RootProps | undefined;

  return {
    title: props?.title || undefined,
    description: props?.description || undefined,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ puckPath: string[] }>;
}) {
  const { puckPath = [] } = await params;
  const { isEdit, path } = resolvePuckPath(puckPath);
  const stored = await getPage(path);
  // A brand-new page starts empty; the homepage starts from the seed content
  // so the editor is never a blank canvas on first run.
  const fallback = path === "/" ? homeData : emptyData;

  if (isEdit) {
    return <Client path={path} data={(stored as Data) || (fallback as Data)} />;
  }

  const data = (stored as UserData) || (path === "/" ? homeData : null);

  if (!data) notFound();

  const resolvedData = await resolveAllData<Components, RootProps>(
    data,
    config as unknown as Config,
    {}
  );

  return (
    <Render
      config={config as unknown as Config}
      data={resolvedData}
      metadata={{}}
    />
  );
}
