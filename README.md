# Dovis

Trang cá nhân song ngữ Việt và Anh. Website tĩnh, không cần cài thư viện, không dùng dịch vụ theo dõi.

## GitHub Pages

Trong Settings → Pages chọn Deploy from a branch → main → /(root) → Save.
Địa chỉ dự kiến https://dovis260310.github.io/portfolio/

## Chạy thử

Từ thư mục chứa index.html, chạy `python -m http.server 8000` rồi mở http://localhost:8000/ trong trình duyệt. Service worker hoạt động trên localhost hoặc HTTPS.

## Cập nhật

- Sửa nội dung và các liên kết trong index.html, about.html và contact.html. Nội dung tiếng Anh nằm trong thuộc tính data-en.
- Thay avatar-4k.webp bằng ảnh vuông 3840 × 3840. Nền Ember Glass là ember-4k.webp (3840 × 2160).
- Tăng số phiên bản cacheName trong sw.js mỗi lần xuất bản. Thêm tệp mới vào files nếu cần đọc ngoại tuyến.
- Mở trang khi có mạng và đợi bộ nhớ đệm tải xong. Ba trang, phông chữ và hình ảnh có sẵn khi ngoại tuyến. Mạng xã hội và việc gửi email cần có kết nối.
- DM Sans và Bodoni Moda được dùng theo giấy phép SIL Open Font License, xem hai tệp LICENSE kèm theo.

## Ember Glass

Ảnh nền lấy từ [ghim do chủ website cung cấp](https://www.pinterest.com/pin/934989572664217151/), kích thước ban đầu 736 × 414. Ảnh nền và ảnh đại diện đã được phục hồi chi tiết bằng AI và nâng độ phân giải, không phải ảnh chụp 4K gốc. Quyền sử dụng ảnh tách biệt với giấy phép của thư viện.

Hiệu ứng dựa trên [bài hướng dẫn Kujo Studio](https://kujo.studio/#/tutorials/shader-effects-inc-shaders) và [Shaders](https://github.com/shader-effects-inc/shaders). Trong ember.js, ImageTexture và FlowField tạo độ lệch nhẹ ở vùng lửa. Trình duyệt thiếu WebGPU sẽ hiển thị hiệu ứng CSS. Nút ngọn lửa tắt chuyển động và lưu lựa chọn trên thiết bị. Nếu thiết bị yêu cầu giảm chuyển động, trang mặc định tắt hiệu ứng. Người xem vẫn có thể chủ động bật bằng nút ngọn lửa.

GitHub Pages dùng trực tiếp bản heat.js đã đóng gói. Chỉ cần chạy các lệnh dưới đây nếu muốn đóng gói lại thư viện.

```sh
npm install --no-save --no-package-lock shaders@5.1.2 esbuild@0.28.2
node build-shaders.mjs
```

Không đưa node_modules vào Git. Tăng phiên bản bộ nhớ đệm trong sw.js sau mỗi lần sửa website.

## Hiển thị trên màn hình UHD

Canvas tàn lửa dùng mật độ điểm ảnh của trình duyệt với giới hạn 8.294.400 điểm ảnh và cạnh dài tối đa 3840 px. Khi chuyển tab, hiệu ứng dừng để tiết kiệm tài nguyên. Các nút, chữ và biểu tượng co giãn theo kích thước cửa sổ. Dùng nút Ngắm cảnh để xem toàn bộ nền ở tỉ lệ màn hình hiện tại.
