/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig, CustomField } from "@/core/types";
import { Cta, Link, Section } from "../components";
import { imageField } from "../fields/imageField";
import { resolveLucideIcon } from "../icons";

const SocialIcon = ({ icon }: { icon?: string }) => {
  return resolveLucideIcon(icon, "Share2", { size: 14, strokeWidth: 1.75 });
};

export type CommunitySocial = {
  label: string;
  href: string;
  icon?: string;
};

export type CommunityShareProps = {
  anchor?: string;
  title: string;
  description: string;
  photo1: string;
  photo2: string;
  photo3: string;
  photo4: string;
  photoRatio?: "3:4" | "1:1" | "4:5" | "2:3";
  ctaLabel: string;
  ctaHref: string;
  socials: CommunitySocial[];
};

export const CommunityShare: ComponentConfig<CommunityShareProps> = {
  label: "Kỷ niệm & Đánh giá",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    description: { type: "textarea", contentEditable: true, label: "Mô tả" },
    photoRatio: {
      type: "select",
      label: "Tỉ lệ ảnh kỷ niệm",
      options: [
        { label: "3:4 (Dọc chuẩn Editorial)", value: "3:4" },
        { label: "2:3 (Dọc cao)", value: "2:3" },
        { label: "4:5 (Dọc vừa)", value: "4:5" },
        { label: "1:1 (Vuông)", value: "1:1" },
      ],
    },
    photo1: imageField("Ảnh 1") as CustomField<any>,
    photo2: imageField("Ảnh 2") as CustomField<any>,
    photo3: imageField("Ảnh 3") as CustomField<any>,
    photo4: imageField("Ảnh 4") as CustomField<any>,
    ctaLabel: { type: "text", contentEditable: true, label: "Nhãn nút" },
    ctaHref: { type: "text", label: "Link nút" },
    socials: {
      type: "array",
      label: "Mạng xã hội",
      getItemSummary: (item, index) =>
        item.label || `Mạng xã hội ${(index ?? 0) + 1}`,
      defaultItemProps: {
        label: "Instagram",
        href: "https://instagram.com",
        icon: "Instagram",
      },
      arrayFields: {
        label: { type: "text", contentEditable: true, label: "Tên" },
        href: { type: "text", label: "Link" },
        icon: { type: "text", label: "Icon" },
      },
    },
  },
  defaultProps: {
    anchor: "cong-dong",
    title: "TỪNG ĐẾN VỚI XƯỞNG MÂY?",
    description:
      "Hãy chia sẻ cảm nhận và hình ảnh về buổi vẽ của bạn. Mỗi câu chuyện đều giúp xưởng hoàn thiện hơn mỗi ngày.",
    photo1: "/oil-painting-easel.jpg",
    photo2: "/sketch-sculptures.jpg",
    photo3: "/still-life-wine.jpg",
    photo4: "/city-rain-illustration.jpg",
    photoRatio: "3:4",
    ctaLabel: "Chia sẻ cảm nhận của bạn",
    ctaHref: "#dang-ky",
    socials: [
      { label: "Instagram", href: "https://instagram.com", icon: "Instagram" },
      { label: "Facebook", href: "https://facebook.com", icon: "Facebook" },
      { label: "TikTok", href: "https://tiktok.com", icon: "Share2" },
      { label: "Zalo", href: "https://zalo.me", icon: "MessageCircle" },
    ],
  },
  render: ({
    anchor,
    title,
    description,
    photo1,
    photo2,
    photo3,
    photo4,
    photoRatio = "3:4",
    ctaLabel,
    ctaHref,
    socials = [],
    puck,
  }) => {
    const photos = [photo1, photo2, photo3, photo4];
    const ratioClass = `st-community--ratio-${(photoRatio || "3:4").replace(
      ":",
      "-"
    )}`;

    return (
      <Section id={anchor} className={`st-community ${ratioClass}`}>
        {(title || description) && (
          <div className="st-community__header">
            {title && <h2 className="st-community__title">{title}</h2>}
            {description && <p className="st-community__desc">{description}</p>}
          </div>
        )}

        <div className="st-community__grid">
          {photos.map((photo, index) => (
            <div key={index} className="st-community__item">
              {photo ? (
                <img
                  src={photo}
                  alt={`Kỷ niệm ${index + 1}`}
                  className="st-community__image"
                />
              ) : (
                <div
                  className="st-community__image st-placeholder"
                  role="img"
                  aria-label={`Ảnh ${index + 1}`}
                >
                  Ảnh {index + 1}
                </div>
              )}
            </div>
          ))}
        </div>

        {(ctaLabel || (socials && socials.length > 0)) && (
          <div className="st-community__actions">
            {ctaLabel && (
              <Cta
                href={ctaHref}
                variant="primary"
                className="st-btn--accent"
                editing={puck?.isEditing}
              >
                {ctaLabel}
              </Cta>
            )}

            {socials && socials.length > 0 && (
              <div className="st-community__socials">
                {socials.map((social, index) => (
                  <Link
                    key={`${social.label}-${index}`}
                    href={social.href}
                    editing={puck?.isEditing}
                    className="st-community__social-link"
                  >
                    <SocialIcon icon={social.icon} />
                    <span>{social.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </Section>
    );
  },
};
