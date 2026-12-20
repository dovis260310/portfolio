# Dovis

Trang cá nhân song ngữ Việt và Anh. Website tĩnh, không cần cài thư viện, không dùng dịch vụ theo dõi.

## GitHub Pages

Trong Settings → Pages chọn Deploy from a branch → main → /(root) → Save.
Địa chỉ dự kiến https://dovis260310.github.io/portfolio/

## Chạy thử

Từ thư mục chứa index.html, chạy `python -m http.server 8000` rồi mở http://localhost:8000/ trong trình duyệt. Service worker hoạt động trên localhost hoặc HTTPS.

## Cập nhật

- Sửa nội dung và các liên kết trong index.html, about.html và contact.html. Nội dung tiếng Anh nằm trong thuộc tính data-en.
- Thay avatar.webp bằng ảnh gần vuông. Nền Ember Glass là ember.jpg.
- Tăng số phiên bản cacheName trong sw.js mỗi lần xuất bản. Thêm tệp mới vào files nếu cần đọc ngoại tuyến.
- Mở trang khi có mạng và đợi bộ nhớ đệm tải xong. Ba trang, phông chữ và hình ảnh có sẵn khi ngoại tuyến. Mạng xã hội và việc gửi email cần có kết nối.
- DM Sans và Bodoni Moda được dùng theo giấy phép SIL Open Font License, xem hai tệp LICENSE kèm theo.

## Ember Glass

Ảnh nền lấy từ [ghim do chủ website cung cấp](https://www.pinterest.com/pin/934989572664217151/), kích thước 736 × 414. Quyền sử dụng ảnh tách biệt với giấy phép của thư viện.

Hiệu ứng dựa trên [bài hướng dẫn Kujo Studio](https://kujo.studio/#/tutorials/shader-effects-inc-shaders) và [Shaders](https://github.com/shader-effects-inc/shaders). Trong ember.js, ImageTexture và FlowField tạo độ lệch nhẹ ở vùng lửa. Trình duyệt thiếu WebGPU sẽ hiển thị hiệu ứng CSS. Nút ngọn lửa tắt chuyển động và lưu lựa chọn trên thiết bị. Trang cũng tôn trọng tùy chọn giảm chuyển động của hệ điều hành.

GitHub Pages dùng trực tiếp bản heat.js đã đóng gói. Chỉ cần chạy các lệnh dưới đây nếu muốn đóng gói lại thư viện.

```sh
npm install --no-save --no-package-lock shaders@5.1.2 esbuild@0.28.2
node build-shaders.mjs
```

Không đưa node_modules vào Git. Tăng phiên bản bộ nhớ đệm trong sw.js sau mỗi lần sửa website.
