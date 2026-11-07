import "./styles.css";

import React from "react";
import type { RootConfig } from "@/core";

import { fontVariables } from "./fonts";

export type RootProps = {
  title: string;
  description: string;
};

export const Root: RootConfig<{ props: RootProps }> = {
  defaultProps: {
    title: "Mọ Studio — Học vẽ cho người mới bắt đầu",
    description:
      "Lớp hội họa và workshop nghệ thuật tại Đà Nẵng cho người lớn và trẻ từ 8 tuổi. Khóa 2 đến 8 buổi, sĩ số tối đa 8 học viên, dụng cụ đầy đủ, không cần kinh nghiệm.",
  },
  fields: {
    title: { type: "text", label: "Tiêu đề trang" },
    description: { type: "textarea", label: "Meta description" },
  },
  render: ({ children }) => (
    <div className={`st-page ${fontVariables}`}>{children}</div>
  ),
};

export default Root;
