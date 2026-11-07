/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { ComponentConfig, CustomField } from "@/core/types";
import {
  Facebook,
  Globe,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Share2,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Cta, Link, Section } from "../components";
import { imageField } from "../fields/imageField";

const ICON_MAP: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  Share2,
  MessageCircle,
  Globe,
  Youtube,
  Twitter,
  Send,
  Phone,
  Mail,
};

function resolveSocialIcon(name?: string): LucideIcon {
  if (!name) return Share2;

  if (ICON_MAP[name]) {
    return ICON_MAP[name];
  }

  const pascalName = name
    .split(/[-_\s]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");

  if (ICON_MAP[pascalName]) {
    return ICON_MAP[pascalName];
  }

  const anyIcons = LucideIcons as unknown as Record<
    string,
    LucideIcon | undefined
  >;
  const dynamicIcon = anyIcons[pascalName] || anyIcons[name];
  if (
    dynamicIcon &&
    (typeof dynamicIcon === "function" || typeof dynamicIcon === "object")
  ) {
    return dynamicIcon;
  }

  return Share2;
}

const SocialIcon = ({ icon }: { icon?: string }) => {
  if (icon && icon.trim().startsWith("<svg")) {
    return (
      <span
        aria-hidden="true"
        style={{ display: "inline-flex", width: 14, height: 14 }}
        dangerouslySetInnerHTML={{ __html: icon }}
      />
    );
  }

  const IconComponent = resolveSocialIcon(icon);
  return <IconComponent size={14} strokeWidth={1.75} aria-hidden="true" />;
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
    photo1: "/hero-illustration.jpg",
    photo2: "/hero-illustration.jpg",
    photo3: "/hero-illustration.jpg",
    photo4: "/hero-illustration.jpg",
    ctaLabel: "Chia sẻ cảm nhận của bạn",
    ctaHref: "#dat-cho",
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
    ctaLabel,
    ctaHref,
    socials = [],
    puck,
  }) => {
    const photos = [photo1, photo2, photo3, photo4];

    return (
      <Section id={anchor} className="st-community">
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
