"use client";

import { Button, Puck } from "@/core";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Data } from "@/core";

import config from "../../config";

export function Client({ path, data }: { path: string; data: Data }) {
  const router = useRouter();
  const [toast, setToast] = useState<{
    kind: "saving" | "ok" | "error";
    text: string;
  } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = (kind: "saving" | "ok" | "error", text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ kind, text });
    if (kind !== "saving") {
      timer.current = setTimeout(
        () => setToast(null),
        kind === "ok" ? 4000 : 8000
      );
    }
  };

  return (
    <>
      <Puck
        config={config}
        data={data}
        headerPath={path}
        iframe={{ enabled: true }}
        onPublish={async (next: Data) => {
          show("saving", "Đang xuất bản…");
          try {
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
            show(
              "ok",
              "Đã xuất bản. Trang công khai có thể mất ~1 phút để cập nhật."
            );
          } catch (error) {
            show(
              "error",
              error instanceof Error ? error.message : "Không lưu được trang."
            );
            throw error;
          }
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
      {toast && (
        <div
          role="status"
          style={{
            position: "fixed",
            right: 24,
            bottom: 24,
            zIndex: 10000,
            maxWidth: 360,
            padding: "12px 16px",
            borderRadius: 8,
            fontSize: 14,
            color: "#fff",
            background:
              toast.kind === "error"
                ? "#c0392b"
                : toast.kind === "ok"
                ? "#1e7a46"
                : "#333",
            boxShadow: "0 4px 16px rgba(0,0,0,.25)",
          }}
        >
          {toast.text}
        </div>
      )}
    </>
  );
}

export default Client;
