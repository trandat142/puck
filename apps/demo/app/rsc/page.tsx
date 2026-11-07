import { Metadata } from "next";
import config from "../../config/server";
import { homeData } from "../../config/studio/initial-data";
import { Components, RootProps } from "../../config/studio/types";

import { Config } from "@/core";
import { Render, resolveAllData } from "@/core/bundle/rsc";

// NB This demo route renders a Puck page fully on the server. It exists to
// verify the studio blocks work without a client bundle.
const conf = config as unknown as Config;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: homeData.root.props?.title,
  };
}

export default async function Page() {
  const metadata = {
    example: "Hello, world",
  };

  const resolvedData = await resolveAllData<Components, RootProps>(
    homeData,
    conf,
    metadata
  );

  return <Render config={conf} data={resolvedData} metadata={metadata} />;
}
