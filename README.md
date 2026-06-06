# Portfolio học phần - Trần Đức Tuấn

Website portfolio học phần của Trần Đức Tuấn, MSSV 25021998, lớp môn học UET.A11, lớp chuyên ngành QH2025I-CS, Trường Đại học Công nghệ, Đại học Quốc gia Hà Nội.

## Cấu trúc

- `index.html`: trang chủ, giới thiệu cá nhân, danh sách 6 bài tập và tiến trình học tập.
- `pages/`: trang chi tiết từng bài và trang tổng kết.
- `files/`: PDF minh chứng từ `bai1.pdf` đến `bai6.pdf`.
- `images/`: favicon, avatar SVG và hình minh họa bài tập.
- `css/style.css`: layout responsive và design tokens.
- `js/script.js`: cấu hình theme, menu mobile, active nav và hiệu ứng hiển thị.

## Theme

Theme đang dùng là `tech-dark`, định hướng Công nghệ thông tin:

- Primary: deep blue
- Accent: cyan
- Background: dark navy
- Card: trắng/xám sáng
- Layout: hero 2 cột, terminal/code card, project cards và summary grid

Để đổi theme cho sinh viên khác, sửa `data-theme` trên thẻ `body`, thêm object mới trong `themeConfig` của `js/script.js`, sau đó cập nhật các CSS variables tương ứng trong `css/style.css`.
