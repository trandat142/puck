"use client";

import React, { useState } from "react";

export type LeadFormField = {
  label: string;
  name: string;
  type: string;
  required: boolean;
  placeholder: string;
  options: string;
};

export type LeadFormFormProps = {
  fields: LeadFormField[];
  submitLabel: string;
  note: string;
  successTitle: string;
  successText: string;
  /** True while the block is rendered inside the Puck editor. */
  editing?: boolean;
};

const inputType = (type: string) => {
  if (type === "email" || type === "tel" || type === "number") return type;
  return "text";
};

export const LeadFormForm = ({
  fields,
  submitLabel,
  note,
  successTitle,
  successText,
  editing = false,
}: LeadFormFormProps) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const setValue = (name: string, value: string) =>
    setValues((current) => ({ ...current, [name]: value }));

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    // Never write a real lead from the editor preview.
    if (editing) {
      setError("Form chỉ gửi được trên trang đã publish.");
      return;
    }

    const missing = fields.find(
      (field) => field.required && !values[field.name]?.trim()
    );

    if (missing) {
      setError(`Vui lòng điền ${missing.label.toLowerCase()}.`);
      return;
    }

    const email = fields.find((field) => field.type === "email");
    if (email && values[email.name] && !/.+@.+\..+/.test(values[email.name])) {
      setError("Email chưa đúng định dạng.");
      return;
    }

    const form = event.currentTarget;
    const honeypot = new FormData(form).get("company");

    if (honeypot) {
      // Bots fill hidden fields. Pretend it worked.
      setStatus("done");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          path: window.location.pathname,
          values,
        }),
      });

      if (!res.ok) throw new Error("Không gửi được. Vui lòng thử lại.");

      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Có lỗi xảy ra.");
    }
  };

  if (status === "done") {
    return (
      <div className="st-form__success" role="status">
        <strong style={{ display: "block", marginBottom: 6 }}>
          {successTitle}
        </strong>
        {successText}
      </div>
    );
  }

  return (
    <form className="st-form__card" onSubmit={submit} noValidate>
      <div className="st-form__grid">
        {fields.map((field) => {
          const id = `lead-${field.name}`;
          const wide = field.type === "textarea";

          return (
            <div
              className={`st-field${wide ? " st-field--wide" : ""}`}
              key={field.name}
            >
              <label className="st-field__label" htmlFor={id}>
                {field.label}
                {field.required && (
                  <span className="st-field__required" aria-hidden="true">
                    {" "}
                    *
                  </span>
                )}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  className="st-field__textarea"
                  id={id}
                  name={field.name}
                  placeholder={field.placeholder}
                  required={field.required}
                  value={values[field.name] || ""}
                  onChange={(event) => setValue(field.name, event.target.value)}
                />
              ) : field.type === "select" ? (
                <select
                  className="st-field__select"
                  id={id}
                  name={field.name}
                  required={field.required}
                  value={values[field.name] || ""}
                  onChange={(event) => setValue(field.name, event.target.value)}
                >
                  <option value="">
                    {field.placeholder || "Chọn một mục"}
                  </option>
                  {field.options
                    .split("\n")
                    .map((option) => option.trim())
                    .filter(Boolean)
                    .map((option) => (
                      <option value={option} key={option}>
                        {option}
                      </option>
                    ))}
                </select>
              ) : (
                <input
                  className="st-field__input"
                  id={id}
                  name={field.name}
                  type={inputType(field.type)}
                  placeholder={field.placeholder}
                  required={field.required}
                  value={values[field.name] || ""}
                  onChange={(event) => setValue(field.name, event.target.value)}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="st-honeypot" aria-hidden="true">
        <label htmlFor="lead-company">Company</label>
        <input
          id="lead-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {error && (
        <p className="st-form__error" role="alert" style={{ marginTop: 16 }}>
          {error}
        </p>
      )}

      <div className="st-form__actions">
        <button
          className="st-btn st-btn--primary"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Đang gửi…" : submitLabel}
        </button>
        {note && <p className="st-form__note">{note}</p>}
      </div>
    </form>
  );
};
