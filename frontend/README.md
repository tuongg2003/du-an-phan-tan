# Bếp Nhà — Frontend tuần 1

Frontend React cho website đặt món Bếp Nhà. Tuần 1 bao gồm trang chủ, thực đơn,
tìm kiếm/lọc món và giỏ hàng lưu trên trình duyệt.

## Chạy ứng dụng

Yêu cầu Node.js 20.19+.

```bash
npm install
npm run dev
```

Tạo bản dựng production bằng `npm run build`.

## Chức năng hiện có

- Điều hướng trang chủ, thực đơn, giỏ hàng và trang chờ Checkout.
- Tìm kiếm tên món và lọc theo danh mục; có trạng thái khi không có kết quả.
- Thêm/xóa món, tăng/giảm số lượng, tính tạm tính và đếm món trên Navbar.
- Lưu giỏ hàng bằng `localStorage` qua các lần tải lại trang.
- Dữ liệu thực đơn mẫu và minh họa cục bộ, không cần dịch vụ ảnh bên ngoài.

Checkout hiện là trang thông báo phạm vi sẽ làm trong tuần 2; chưa tạo đơn hàng
hoặc xử lý thanh toán.
