# Project Structure Guide

Chào bạn! Dưới đây là cấu trúc thư mục tối ưu cho dự án Portfolio của bạn (sử dụng Next.js App Router). Cấu trúc này giúp bạn dễ dàng quản lý code, tái sử dụng component và mở rộng dự án sau này.

## 📁 Thư mục chính

### 1. `app/`
- Chứa các file định nghĩa routing (App Router).
- `page.tsx`: File chính của trang chủ.
- `layout.tsx`: Layout chung cho toàn bộ website (Navbar, Footer).
- `globals.css`: Nơi chứa các cấu hình Tailwind CSS và custom styles (như hiệu ứng glassmorphism).

### 2. `components/`
- `ui/`: Chứa các component nhỏ, dùng chung (Button, Input, Card, Badge...).
- `sections/`: Chia nhỏ trang chủ thành các phần (Hero, About, Projects, Experience, Contact). Việc này giúp file `page.tsx` cực kỳ gọn gàng.
- `layouts/`: Các component lớn thuộc về layout (Navbar, Footer, Sidebar).

### 3. `public/`
- Chứa các tài nguyên tĩnh.
- `images/`: Ảnh dự án, ảnh chân dung.
- `icons/`: Các file SVG hoặc icons tùy chỉnh.

### 4. `lib/`
- Chứa các hàm tiện ích (utils), ví dụ: hàm format ngày tháng, hàm xử lý class name (`cn` utility).

### 5. `types/`
- Định nghĩa các interface/type TypeScript (ví dụ: `Project`, `Experience`, `Skill`).

### 6. `constants/`
- Chứa các dữ liệu tĩnh. Thay vì viết cứng (hardcode) thông tin vào component, bạn nên để chúng ở đây (ví dụ: danh sách project, thông tin cá nhân).

### 7. `hooks/`
- Chứa các custom React hooks (ví dụ: `useScroll`, `useActiveSection`).

## 💡 Hướng dẫn chuyển đổi từ `portfolio.html`
Bạn có thể bắt đầu bằng cách:
1. Copy các CSS class từ `<style>` trong `portfolio.html` vào `app/globals.css`.
2. Tách các phần như Hero, About, Projects thành các component trong `components/sections/`.
3. Chuyển thông tin từ HTML sang các file data trong `constants/`.

Chúc bạn sớm hoàn thiện Portfolio chuyên nghiệp của mình!
