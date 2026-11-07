"use client";

import { Button, Puck } from "@/core";
import { useRouter } from "next/navigation";
import type { Data } from "@/core";

import config from "../../config";

export function Client({ path, data }: { path: string; data: Data }) {
  const router = useRouter();

  return (
    <Puck
      config={config}
      data={data}
      headerPath={path}
      iframe={{ enabled: true }}
      onPublish={async (next: Data) => {
        const res = await fetch("/api/puck", {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ path, data: next }),
        });

        if (!res.ok) {
          const payload = await res.json().catch(() => null);
          throw new Error(payload?.error || "Không lưu được trang.");
        }

        router.refresh();
      }}
      overrides={{
        headerActions: ({ children }) => (
          <>
            <Button href={path || "/"} newTab variant="secondary">
              Xem trang
            </Button>
            {children}
          </>
        ),
      }}
    />
  );
}

export default Client;
