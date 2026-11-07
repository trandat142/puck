"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useRef, useState } from "react";
import { AutoField, Button, FieldLabel } from "@/core";
import type { CustomFieldRender } from "@/core/types";
import { ImageIcon, Trash2, Upload } from "lucide-react";

const MAX_MB = 8;

export const ImageUpload: CustomFieldRender<string> = ({
  field,
  name,
  value,
  onChange,
  readOnly,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File) => {
    setError(null);

    if (!file.type.startsWith("image/")) {
      setError("Chỉ nhận file ảnh (jpg, png, webp, svg, avif).");
      return;
    }

    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`Ảnh tối đa ${MAX_MB}MB.`);
      return;
    }

    setUploading(true);

    try {
      const body = new FormData();
      body.append("file", file);

      const res = await fetch("/api/upload", { method: "POST", body });

      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.error || "Upload thất bại.");
      }

      const { url } = await res.json();
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload thất bại.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <FieldLabel
      label={field.label || name}
      readOnly={readOnly}
      icon={<ImageIcon size={16} />}
    >
      <div style={{ display: "grid", gap: 8 }}>
        {value ? (
          <div
            style={{
              position: "relative",
              border: "1px solid var(--puck-color-border, #ddd)",
              background:
                "repeating-conic-gradient(#f3f3f3 0% 25%, #fff 0% 50%) 50% / 12px 12px",
            }}
          >
            <img
              src={value}
              alt=""
              style={{
                display: "block",
                width: "100%",
                maxHeight: 180,
                objectFit: "contain",
              }}
            />
            {!readOnly && (
              <button
                type="button"
                title="Xoá ảnh"
                onClick={() => onChange("")}
                style={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  display: "grid",
                  placeItems: "center",
                  width: 26,
                  height: 26,
                  padding: 0,
                  border: "1px solid var(--puck-color-border, #ddd)",
                  background: "var(--puck-color-surface, #fff)",
                  color: "inherit",
                  cursor: "pointer",
                }}
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              placeItems: "center",
              gap: 6,
              minHeight: 72,
              border: "1px dashed var(--puck-color-border, #ccc)",
              color: "var(--puck-color-text-muted, #777)",
              fontSize: 12,
            }}
          >
            <ImageIcon size={18} />
            Chưa có ảnh
          </div>
        )}

        {!readOnly && (
          <>
            <div style={{ display: "flex", gap: 8 }}>
              <Button
                type="button"
                variant="secondary"
                onClick={() => inputRef.current?.click()}
              >
                {uploading ? "Đang upload…" : value ? "Thay ảnh" : "Chọn ảnh"}
                {uploading ? <Upload size={14} /> : <Upload size={14} />}
              </Button>
            </div>

            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                if (file) void upload(file);
                event.currentTarget.value = "";
              }}
            />
          </>
        )}

        <AutoField
          field={{
            type: "text",
            label: "hoặc dán URL ảnh",
            placeholder: "https://…",
          }}
          value={value}
          onChange={onChange}
          readOnly={readOnly}
        />

        {error && (
          <p style={{ margin: 0, color: "#b3261e", fontSize: 12 }} role="alert">
            {error}
          </p>
        )}
      </div>
    </FieldLabel>
  );
};

/**
 * The field definition lives in `imageField.ts` (a server-safe module) so the
 * RSC config can build field objects without calling into a client module.
 */
