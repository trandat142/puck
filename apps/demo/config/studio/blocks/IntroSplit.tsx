import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Cta } from "../components";
import { Reveal } from "../Reveal";

export type IntroSplitProps = {
  anchor?: string;
  headline: string;
  lede: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

/**
 * Intro under the hero: a large display headline on the left, a short
 * paragraph and two pill buttons on the right.
 */
export const IntroSplit: ComponentConfig<IntroSplitProps> = {
  label: "Giới thiệu (chia đôi)",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    headline: {
      type: "textarea",
      contentEditable: true,
      label: "Tiêu đề lớn",
    },
    lede: { type: "textarea", contentEditable: true, label: "Đoạn mô tả" },
    primaryLabel: { type: "text", contentEditable: true, label: "Nút chính" },
    primaryHref: { type: "text", label: "Link nút chính" },
    secondaryLabel: { type: "text", contentEditable: true, label: "Nút phụ" },
    secondaryHref: { type: "text", label: "Link nút phụ" },
  },
  defaultProps: {
    anchor: "",
    headline: "Học vẽ từ nét cọ đầu tiên, cùng một nhóm nhỏ",
    lede: "Khóa hội họa nền tảng và workshop cuối tuần cho người lớn và trẻ từ 8 tuổi. Dụng cụ đầy đủ, không cần kinh nghiệm. Lớp nhỏ không quá tám học viên để giảng viên theo sát từng nét vẽ của bạn. Sau mỗi khóa, bạn sẽ mang về ít nhất một bức tranh tự tay hoàn thiện.",
    primaryLabel: "Đặt chỗ",
    primaryHref: "#dang-ky",
    secondaryLabel: "Xem lịch xưởng",
    secondaryHref: "#ghe-tham",
  },
  render: ({ anchor, headline, lede, primaryLabel, primaryHref, puck }) => (
    <section id={anchor || undefined} className="st-intro-section">
      <Reveal className="st-intro">
        {headline && <h2 className="st-intro__title">{headline}</h2>}
        <div className="st-intro__aside">
          {lede && <p className="st-intro__lede">{lede}</p>}
          {primaryLabel && (
            <div className="st-btn-row st-intro__actions">
              <Cta
                href={primaryHref}
                variant="primary"
                editing={puck.isEditing}
              >
                {primaryLabel}
              </Cta>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  ),
};
