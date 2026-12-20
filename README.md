# Dovis

Trang cá nhân song ngữ Việt và Anh. Website tĩnh, không cần cài thư viện, không dùng dịch vụ theo dõi.

## GitHub Pages

Trong Settings → Pages chọn Deploy from a branch → main → /(root) → Save.
Địa chỉ dự kiến https://dovis260310.github.io/portfolio/

## Chạy thử

Từ thư mục chứa index.html, chạy `python -m http.server 8000` rồi mở http://localhost:8000/ trong trình duyệt. Service worker hoạt động trên localhost hoặc HTTPS.

## Cập nhật

- Sửa nội dung và các liên kết trong index.html, about.html và contact.html. Nội dung tiếng Anh nằm trong thuộc tính data-en.
- Thay avatar.webp bằng ảnh gần vuông. Nền là dusk.webp.
- Tăng số phiên bản cacheName trong sw.js mỗi lần xuất bản. Thêm tệp mới vào files nếu cần đọc ngoại tuyến.
- Mở trang khi có mạng và đợi bộ nhớ đệm tải xong. Ba trang, phông chữ và hình ảnh có sẵn khi ngoại tuyến. Mạng xã hội và việc gửi email cần có kết nối.
- DM Sans và Bodoni Moda được dùng theo giấy phép SIL Open Font License, xem hai tệp LICENSE kèm theo.
