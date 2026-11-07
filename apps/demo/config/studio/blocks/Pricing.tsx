import React from "react";
import type { ComponentConfig } from "@/core/types";
import { Cta, Section, SectionHead, splitLines } from "../components";

export type PricingProps = {
  anchor: string;
  eyebrow: string;
  title: string;
  lede: string;
  note: string;
  tiers: {
    name: string;
    price: string;
    unit: string;
    summary: string;
    features: string;
    featured: boolean;
    ctaLabel: string;
    ctaHref: string;
  }[];
};

export const Pricing: ComponentConfig<PricingProps> = {
  label: "Học phí",
  fields: {
    anchor: { type: "text", label: "Anchor id" },
    eyebrow: { type: "text", contentEditable: true, label: "Eyebrow" },
    title: { type: "text", contentEditable: true, label: "Tiêu đề" },
    lede: { type: "textarea", contentEditable: true, label: "Mô tả" },
    note: {
      type: "textarea",
      contentEditable: true,
      label: "Ghi chú dưới bảng giá",
    },
    tiers: {
      type: "array",
      label: "Các gói",
      getItemSummary: (item) => item.name || "Gói",
      defaultItemProps: {
        name: "Gói mới",
        price: "0đ",
        unit: "/ khóa",
        summary: "",
        features: "",
        featured: false,
        ctaLabel: "Đăng ký",
        ctaHref: "#dang-ky",
      },
      arrayFields: {
        name: { type: "text", contentEditable: true, label: "Tên gói" },
        price: { type: "text", contentEditable: true, label: "Giá" },
        unit: { type: "text", contentEditable: true, label: "Đơn vị" },
        summary: {
          type: "textarea",
          contentEditable: true,
          label: "Mô tả ngắn",
        },
        features: {
          type: "textarea",
          label: "Quyền lợi (mỗi dòng một ý)",
        },
        featured: {
          type: "radio",
          label: "Làm nổi bật",
          options: [
            { label: "Có", value: true },
            { label: "Không", value: false },
          ],
        },
        ctaLabel: { type: "text", contentEditable: true, label: "Nhãn nút" },
        ctaHref: { type: "text", label: "Link nút" },
      },
    },
  },
  defaultProps: {
    anchor: "hoc-phi",
    eyebrow: "Học phí",
    title: "Ba khóa chính. Không có phí ẩn.",
    lede: "Học phí đã gồm toa, màu và dụng cụ tại xưởng. Bạn chỉ cần mang theo sổ ghi chép.",
    note: "Đóng đủ trước khai giảng 7 ngày giảm 10%. Học viên cũ giới thiệu bạn mới: cả hai nhận thêm 1 buổi studio. Ngoài ra xưởng có workshop cuối tuần 890.000đ/buổi.",
    tiers: [
      {
        name: "Lớp chì cơ bản",
        price: "650.000đ",
        unit: "/ tháng",
        summary: "Bắt đầu từ bút chì, lớp nhỏ và tự chọn lịch học.",
        features:
          "8 buổi, tự chọn lịch\nDụng cụ và màu tại xưởng\nTừ 8 tuổi, không cần kinh nghiệm\nHọc bù 1 buổi nếu báo trước 24 giờ",
        featured: false,
        ctaLabel: "Chọn gói này",
        ctaHref: "#dang-ky",
      },
      {
        name: "Sơn dầu & Acrylic",
        price: "2.400.000đ",
        unit: "/ 8 buổi",
        summary: "Lộ trình đầy đủ từ dựng hình đến tác phẩm acrylic đầu tiên.",
        features:
          "8 buổi trong 8 tuần\nToa A3, màu nước, acrylic\n02 tác phẩm mang về\nBuổi phản hồi riêng 1-1\nĐược học bù 1 buổi",
        featured: true,
        ctaLabel: "Đăng ký nền tảng",
        ctaHref: "#dang-ky",
      },
      {
        name: "Màu nước",
        price: "1.200.000đ",
        unit: "/ 4 buổi",
        summary:
          "Dành cho người muốn làm quen với loang màu và kiểm soát sắc độ.",
        features:
          "4 buổi trong 4 tuần\nGiấy 30×40 và màu nước tại xưởng\n02 tác phẩm mang về\nKhông yêu cầu kinh nghiệm",
        featured: false,
        ctaLabel: "Chọn gói này",
        ctaHref: "#dang-ky",
      },
    ],
  },
  render: ({ anchor, eyebrow, title, lede, note, tiers, puck }) => (
    <Section id={anchor}>
      <SectionHead eyebrow={eyebrow} title={title} lede={lede} />

      <div className="st-pricing__grid">
        {tiers.map((tier, index) => {
          const features = splitLines(tier.features);

          return (
            <div
              className={`st-tier${tier.featured ? " st-tier--featured" : ""}`}
              key={`${tier.name}-${index}`}
            >
              {tier.featured && (
                <span className="st-tier__flag">Được chọn nhiều</span>
              )}

              <h3 className="st-tier__name">{tier.name}</h3>
              <p className="st-tier__price">
                {tier.price}
                {tier.unit && (
                  <span className="st-tier__unit">{tier.unit}</span>
                )}
              </p>
              {tier.summary && (
                <p className="st-tier__summary">{tier.summary}</p>
              )}

              {features.length > 0 && (
                <ul className="st-tier__features">
                  {features.map((feature, featureIndex) => (
                    <li key={`${feature}-${featureIndex}`}>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="st-tier__action">
                <Cta
                  href={tier.ctaHref}
                  variant={tier.featured ? "light" : "primary"}
                  editing={puck.isEditing}
                >
                  {tier.ctaLabel}
                </Cta>
              </div>
            </div>
          );
        })}
      </div>

      {note && <p className="st-tier__note">{note}</p>}
    </Section>
  ),
};
