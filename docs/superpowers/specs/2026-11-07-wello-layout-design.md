# Thiết kế Tái Cấu Trúc Giao Diện Xưởng Mây (Phong cách WELLO Studio)

**Ngày lập:** 2026-11-07  
**Dự án:** Puck Studio Demo (`apps/demo`)  
**Thương hiệu:** Xưởng Mây (Hội họa nền tảng & Workshop nghệ thuật)  
**Mục tiêu:** Tái cấu trúc layout và phong cách giao diện landing page hiện tại sang định dạng Studio trải nghiệm hiện đại (tham chiếu theo layout mẫu WELLO Da Nang), đồng thời vẫn bảo đảm tính tương thích hoàn chỉnh với trình soạn thảo trực quan Puck.

---

## 1. Bảng màu & Ngôn ngữ thiết kế (Design System)

Cập nhật `apps/demo/config/studio/styles.css` với hệ biến màu mới mang hơi hướng Warm Blush & Editorial Studio:

- `--st-canvas`: `#FAF7F2` (Màu nền kem ấm, thanh lịch)
- `--st-paper`: `#FFFFFF` (Nền thẻ card nổi bật nhẹ nhàng)
- `--st-ink`: `#36332E` (Chữ than chì sẫm, độ tương phản cao nhưng không gắt)
- `--st-muted`: `#78736B` (Chữ phụ, nhãn nhỏ)
- `--st-accent`: `#B88280` (Màu hồng đất / rosewood đặc trưng làm điểm nhấn nút CTA và badge)
- `--st-accent-hover`: `#A57270`
- `--st-line`: `#EAE4DC` (Đường viền mảnh, tinh tế)
- `--st-badge-bg`: `#F3ECE7` (Nền badge thông tin)

---

## 2. Danh sách Khối giao diện (Puck Components)

Trang sẽ gồm các block được chuẩn hóa theo cấu hình Puck Component:

### 2.1. `HeroStudio` (hoặc mở rộng `Hero`)
- **Dữ liệu (Props):**
  - `eyebrow`: "Xưởng Mây · Hà Nội"
  - `title`: "Cầm cọ. Chạm vào sắc màu."
  - `accent`: "Mang câu chuyện về nhà."
  - `lede`: Mô tả ngắn gọn về trải nghiệm vẽ tranh cho người lớn
  - `bgImage`: URL ảnh xưởng vẽ góc rộng ngập nắng (mặc định trỏ tới `/hero-illustration.jpg`)
  - `ctaLabel`: "Khám phá các trải nghiệm"
  - `ctaHref`: "#trai-nghiem"

### 2.2. `ValueStrip`
- **Dữ liệu (Props):**
  - Danh sách 3 giá trị cốt lõi:
    1. Icon `Palette` / `Sparkles`: **SÁNG TẠO** — Tự tay hoàn thành tác phẩm từ nét cọ đầu tiên
    2. Icon `Users`: **KẾT NỐI** — Sĩ số nhỏ (4–8 người), không gian ấm cúng và thân mật
    3. Icon `Gift`: **MANG VỀ** — Đóng khung tranh mang về làm kỷ niệm ngay sau buổi học

### 2.3. `ExperienceCatalog` (Khối trung tâm)
- **Dữ liệu (Props):**
  - `eyebrow`: "CÁC TRẢI NGHIỆM TẠI XƯỞNG"
  - `title`: "Chọn một trải nghiệm và biến nó thành một phần ký ức Hà Nội"
  - `categories`: Danh sách tab lọc (Tất cả, Sơn dầu & Acrylic, Màu nước, Workshop cuối tuần, Lớp nền tảng)
  - `items`: Danh sách thẻ trải nghiệm. Mỗi thẻ bao gồm:
    - `category`: Phân loại
    - `title`: Tên buổi học / workshop
    - `description`: Mô tả trải nghiệm
    - `images`: Mảng 3 ảnh thumbnail xếp ngang
    - `duration`: Thời lượng (ví dụ: "2.5 giờ")
    - `capacity`: Sĩ số (ví dụ: "4–8 người")
    - `price`: Mức phí (ví dụ: "Từ 350.000 VNĐ")
    - `ctaLabel`: "Chi tiết & Đặt chỗ"
    - `ctaHref`: "#dat-cho"

### 2.4. `ScenicBanner`
- **Dữ liệu (Props):**
  - `bgImage`: Ảnh phong cảnh Hà Nội hoặc góc sáng tạo toàn cảnh
  - `title`: "MỘT CÁCH SÁNG TẠO ĐỂ CHẬM LẠI GIỮA HÀ NỘI"
  - `description`: "Gặp gỡ những người bạn mới, lắng nghe những câu chuyện đời thường và tạo nên một tác phẩm ý nghĩa."
  - `badges`: 3 thông tin nổi bật (Nhóm nhỏ 4–8 người, Trung tâm Tây Hồ, Dành cho mọi người)

### 2.5. `VisitInfo` (Plan Your Visit)
- **Dữ liệu (Props):**
  - `title`: "GHÉ THĂM XƯỞNG"
  - `items`:
    - Địa chỉ: 28 ngõ 12 Tô Ngọc Vân, Tây Hồ, Hà Nội
    - Giờ mở cửa: Thứ Ba – Chủ Nhật · 9:00 – 18:00
    - Ngôn ngữ: Tiếng Việt · English
    - Liên hệ: xuongmay.art@gmail.com
  - `ctaLabel`: "Đặt lịch trải nghiệm"
  - `ctaHref`: "#dat-cho"
  - `note`: "Chọn trải nghiệm và ngày phù hợp. Xưởng sẽ liên hệ xác nhận trong ngày."

### 2.6. `CommunityShare` & Footer
- **Dữ liệu (Props):**
  - `title`: "TỪNG ĐẾN VỚI XƯỞNG MÂY?"
  - `description`: "Hãy chia sẻ cảm nhận và hình ảnh về buổi vẽ của bạn cùng xưởng."
  - `gallery`: Mảng 4 ảnh vuông khoảnh khắc học viên
  - `ctaLabel`: "Gửi cảm nhận"
  - `socials`: Instagram, Facebook, TikTok, Zalo

---

## 3. Kiến trúc mã nguồn & Tích hợp Puck

1. **Thư mục components mới:**
   - `apps/demo/config/studio/blocks/ValueStrip.tsx`
   - `apps/demo/config/studio/blocks/ExperienceCatalog.tsx`
   - `apps/demo/config/studio/blocks/ScenicBanner.tsx`
   - `apps/demo/config/studio/blocks/VisitInfo.tsx`
   - `apps/demo/config/studio/blocks/CommunityShare.tsx`
2. **Cập nhật danh mục Puck:**
   - Trong `apps/demo/config/studio/index.tsx`, đăng ký các block mới vào `categories` và `components`.
   - Cập nhật `apps/demo/config/studio/types.ts` với kiểu Props tương ứng.
3. **Cập nhật dữ liệu trang (`pages.json` & `initial-data.ts`):**
   - Đặt thứ tự hiển thị chuẩn WELLO cho route `/`.
   - Giữ nguyên các block chức năng như `SiteHeader`, `SiteFooter`, `LeadForm` (form đặt lịch).
