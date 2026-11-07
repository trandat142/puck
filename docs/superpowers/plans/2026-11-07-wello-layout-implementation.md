# Tái Cấu Trúc Giao Diện Xưởng Mây Theo Phong Cách WELLO Studio - Kế Hoạch Thực Hiện

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Xây dựng và tích hợp trọn bộ các block giao diện theo layout WELLO Studio cho thương hiệu Xưởng Mây trên nền tảng Puck visual editor, cập nhật dữ liệu trang chủ hoàn chỉnh.

**Architecture:** Bổ sung 5 block giao diện mới (`ValueStrip`, `ExperienceCatalog`, `ScenicBanner`, `VisitInfo`, `CommunityShare`) vào hệ thống Puck Studio của `apps/demo`, mở rộng CSS token theo tone Warm Blush & Editorial, đăng ký vào Puck config và cấu hình dữ liệu mặc định trong `pages.json`.

**Tech Stack:** React 19, Next.js 16 (App Router), Puck Editor (`@puckeditor/core`), Lucide Icons, CSS Modules / Global Studio CSS.

**Spec:** `docs/superpowers/specs/2026-11-07-wello-layout-design.md`

## Global Constraints

- Mọi component đều phải tuân thủ chuẩn `ComponentConfig<TProps>` của `@puckeditor/core`.
- Tất cả các trường hình ảnh và văn bản đều có thể chỉnh sửa trực tiếp (inline) hoặc qua inspector sidebar của Puck.
- Server-safe: Không import trực tiếp browser API trong định nghĩa config để hỗ trợ React Server Components (RSC).
- Ngôn ngữ nội dung: Tiếng Việt, giữ đúng thương hiệu và câu chuyện của Xưởng Mây Hà Nội.

---

### Task 1: Cập nhật Design System Tokens & Style Studio

**Files:**
- Modify: `apps/demo/config/studio/styles.css`

**Interfaces:**
- Produces: CSS variables `--st-accent`, `--st-accent-hover`, `--st-badge-bg`, `--st-paper`, các class hỗ trợ layout `.st-pill`, `.st-badge-row`, `.st-catalog`, `.st-visit-card`.

- [ ] **Step 1: Bổ sung CSS tokens và typography**
  Cập nhật biến màu Warm Blush (`#B88280`, `#FAF7F2`, `#36332E`) và các helper class cho catalog, thumbnail grid 3 ảnh, badges vào `apps/demo/config/studio/styles.css`.

- [ ] **Step 2: Kiểm tra build CSS**
  Chạy kiểm tra cú pháp CSS hoặc xác nhận server Next.js biên dịch styles thành công không có lỗi.

- [ ] **Step 3: Commit**
  ```bash
  git add apps/demo/config/studio/styles.css
  git commit -m "style: add wello warm blush design tokens and layout classes"
  ```

---

### Task 2: Block `ValueStrip` (3 Giá Trị Cốt Lõi)

**Files:**
- Create: `apps/demo/config/studio/blocks/ValueStrip.tsx`

**Interfaces:**
- Produces: `ValueStrip: ComponentConfig<ValueStripProps>`

- [ ] **Step 1: Viết ComponentConfig cho `ValueStrip`**
  Gồm 3 mục: SÁNG TẠO (CREATE), KẾT NỐI (CONNECT), MANG VỀ (TAKE HOME) với icon tối giản, tiêu đề in hoa thanh lịch và mô tả ngắn.

- [ ] **Step 2: Viết giao diện render chuẩn responsive**
  Hiển thị ngang trên desktop (3 cột cân đối) và co giãn mượt mà trên mobile.

- [ ] **Step 3: Commit**
  ```bash
  git add apps/demo/config/studio/blocks/ValueStrip.tsx
  git commit -m "feat(studio): add ValueStrip block"
  ```

---

### Task 3: Block `ExperienceCatalog` (Lưới 3 Ảnh & Danh Mục Trải Nghiệm)

**Files:**
- Create: `apps/demo/config/studio/blocks/ExperienceCatalog.tsx`

**Interfaces:**
- Produces: `ExperienceCatalog: ComponentConfig<ExperienceCatalogProps>`

- [ ] **Step 1: Định nghĩa cấu trúc Props & Fields của `ExperienceCatalog`**
  Hỗ trợ tab danh mục (All, Sơn dầu & Acrylic, Màu nước, Workshop cuối tuần, Lớp nền tảng) và danh sách thẻ trải nghiệm. Mỗi thẻ chứa 3 ảnh thumbnail xếp ngang, tên trải nghiệm, mô tả, và hàng thông tin (Thời lượng, Sĩ số, Mức phí).

- [ ] **Step 2: Viết giao diện Render cho ExperienceCatalog**
  Bố cục thanh lịch với font Serif, bộ lọc pill bấm chuyển danh mục linh hoạt, lưới 3 ảnh bo góc tinh tế (`border-radius: 8px`), các badge icon nhỏ cho thời lượng, sĩ số và giá.

- [ ] **Step 3: Commit**
  ```bash
  git add apps/demo/config/studio/blocks/ExperienceCatalog.tsx
  git commit -m "feat(studio): add ExperienceCatalog block with 3-image layout"
  ```

---

### Task 4: Block `ScenicBanner` (Banner Cảnh Quan Full-Width)

**Files:**
- Create: `apps/demo/config/studio/blocks/ScenicBanner.tsx`

**Interfaces:**
- Produces: `ScenicBanner: ComponentConfig<ScenicBannerProps>`

- [ ] **Step 1: Định nghĩa ComponentConfig cho `ScenicBanner`**
  Trường ảnh nền toàn cảnh, tiêu đề "MỘT CÁCH SÁNG TẠO ĐỂ CHẬM LẠI GIỮA HÀ NỘI", đoạn mô tả ngắn, và 3 badge nổi bật bên dưới.

- [ ] **Step 2: Xây dựng render component**
  Bố cục ảnh nền rộng tràn viền (full-width), lớp phủ mờ tạo tương phản đọc chữ tốt, 3 icon-badge nằm bên dưới ảnh.

- [ ] **Step 3: Commit**
  ```bash
  git add apps/demo/config/studio/blocks/ScenicBanner.tsx
  git commit -m "feat(studio): add ScenicBanner block"
  ```

---

### Task 5: Block `VisitInfo` (Plan Your Visit)

**Files:**
- Create: `apps/demo/config/studio/blocks/VisitInfo.tsx`

**Interfaces:**
- Produces: `VisitInfo: ComponentConfig<VisitInfoProps>`

- [ ] **Step 1: Xây dựng ComponentConfig cho `VisitInfo`**
  Bao gồm tiêu đề "GHÉ THĂM XƯỞNG", danh sách thông tin (Địa chỉ, Giờ mở cửa, Ngôn ngữ, Liên hệ), nút CTA lớn "Đặt lịch trải nghiệm", và ghi chú xác nhận.

- [ ] **Step 2: Render giao diện thẻ thông tin**
  Thiết kế dạng card tối giản, căn giữa, nền kem nhạt, các dòng thông tin có icon minh họa tương ứng.

- [ ] **Step 3: Commit**
  ```bash
  git add apps/demo/config/studio/blocks/VisitInfo.tsx
  git commit -m "feat(studio): add VisitInfo block"
  ```

---

### Task 6: Block `CommunityShare` (Kỷ Niệm & Đánh Giá)

**Files:**
- Create: `apps/demo/config/studio/blocks/CommunityShare.tsx`

**Interfaces:**
- Produces: `CommunityShare: ComponentConfig<CommunityShareProps>`

- [ ] **Step 1: Xây dựng ComponentConfig cho `CommunityShare`**
  Tiêu đề "TỪNG ĐẾN VỚI XƯỞNG MÂY?", mô tả, lưới 4 ảnh vuông kỷ niệm học viên, nút CTA "Gửi cảm nhận & ảnh", và các liên kết mạng xã hội.

- [ ] **Step 2: Render giao diện**
  Lưới 4 ảnh vuông đồng đều, nút bấm tone hồng đất `rosewood`, icon mạng xã hội gọn gàng.

- [ ] **Step 3: Commit**
  ```bash
  git add apps/demo/config/studio/blocks/CommunityShare.tsx
  git commit -m "feat(studio): add CommunityShare block"
  ```

---

### Task 7: Đăng ký Components & Types vào Puck Studio Config

**Files:**
- Modify: `apps/demo/config/studio/types.ts`
- Modify: `apps/demo/config/studio/index.tsx`

**Interfaces:**
- Consumes: `ValueStrip`, `ExperienceCatalog`, `ScenicBanner`, `VisitInfo`, `CommunityShare`
- Produces: Cập nhật `conf.categories` và `conf.components`

- [ ] **Step 1: Mở rộng `types.ts`**
  Khai báo kiểu Props của 5 block mới vào interface `StudioComponentProps`.

- [ ] **Step 2: Đăng ký vào `index.tsx`**
  Đưa 5 block vào danh mục của Puck (Mở đầu, Trải nghiệm, Điểm nhấn, Chuyển đổi).

- [ ] **Step 3: Commit**
  ```bash
  git add apps/demo/config/studio/types.ts apps/demo/config/studio/index.tsx
  git commit -m "feat(studio): register wello layout blocks in puck config"
  ```

---

### Task 8: Cấu hình Trang Chủ Mặc Định & Kiểm Tra Hoàn Thiện

**Files:**
- Modify: `apps/demo/.data/pages.json`
- Modify: `apps/demo/config/studio/initial-data.ts`

- [ ] **Step 1: Cập nhật nội dung `pages.json` cho route `/`**
  Sắp xếp các block theo thứ tự chuẩn WELLO:
  1. `SiteHeader`
  2. `Hero` (dùng ảnh minh họa vừa thêm `/hero-illustration.jpg`)
  3. `ValueStrip` (Create - Connect - Take Home)
  4. `ExperienceCatalog` (các trải nghiệm vẽ tranh phong phú)
  5. `ScenicBanner` (Hà Nội thơ mộng)
  6. `VisitInfo` (Thông tin ghé thăm & đặt lịch)
  - `LeadForm` (Form đặt lịch chi tiết với anchor `#dat-cho`)
  7. `CommunityShare` (Kỷ niệm học viên)
  8. `SiteFooter`

- [ ] **Step 2: Đồng bộ `initial-data.ts`**
  Đảm bảo khi khởi tạo môi trường mới dữ liệu vẫn hiển thị chuẩn.

- [ ] **Step 3: Xác minh trên trình duyệt và API**
  Chạy curl kiểm tra route `/` và `/edit` trên `http://localhost:3000`, đảm bảo HTTP 200 OK và không phát sinh lỗi hydrate/render.

- [ ] **Step 4: Commit**
  ```bash
  git add apps/demo/.data/pages.json apps/demo/config/studio/initial-data.ts
  git commit -m "feat: apply wello studio layout to xuong may landing page"
  ```
