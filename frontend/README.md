# Bếp Nhà — Frontend tuần 1

Frontend React cho website đặt món Bếp Nhà với thực đơn đặc sản Bắc Kạn. Tuần 1
bao gồm trang chủ, thực đơn, tìm kiếm/lọc món và giỏ hàng lưu trên trình duyệt.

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
- Ảnh minh họa riêng cho từng đặc sản và ảnh hồ Ba Bể được lưu cục bộ trong
  `public/images`; phần lớn ảnh món ăn lấy từ Unsplash. Ảnh nền hồ Ba Bể là
  [Ba Be Lake - 01](https://commons.wikimedia.org/wiki/File:Ba_Be_Lake_-_01.jpg)
  của Benjamin Smith, CC BY-SA 4.0 (đã đổi kích thước).
  Ảnh cá nướng và khâu nhục có nguồn từ Wikimedia Commons:
  [Grilled Hemibagrus elongatus 2](https://commons.wikimedia.org/wiki/File:Grilled_Hemibagrus_elongatus_2.jpg)
  của Hungvuongking/Phó Nháy, CC BY-SA 3.0; [Thit Khau Nhuc ANSa Hanoi](https://commons.wikimedia.org/wiki/File:Thit_Khau_Nhuc_ANSa_Hanoi.jpg)
  của Leduong5004864, CC BY-SA 4.0. Ảnh món mới: [Cơm LAM bản Nưa](https://commons.wikimedia.org/wiki/File:C%C6%A1m_LAM_b%E1%BA%A3n_N%C6%B0a,Con_Cu%C3%B4ng,Ngh%E1%BB%87_An.jpg)
  của KoheiU (CC0); [Ruou can for sale](https://commons.wikimedia.org/wiki/File:Ruou_can_for_sale.jpg)
  của Genghiskhanviet (phạm vi công cộng); [Thịt hun khói](https://commons.wikimedia.org/wiki/File:Th%E1%BB%8Bt_hun_kh%C3%B3i.jpg)
  của Viethavvh, CC BY-SA 3.0; [Mắm tôm chua dì Cẩn](https://commons.wikimedia.org/wiki/File:Mam_tom_chua_di_Can.jpg)
  của Blemo25, CC BY-SA 4.0. Ảnh rượu và tép chua mang tính minh họa.
  Ứng dụng không tải ảnh từ dịch vụ bên ngoài khi chạy.
- Thanh điều hướng sáng dạng tab, bảng màu đỏ vang – hồng phấn – trắng ngà,
  dùng Inter và Playfair Display.

Checkout hiện là trang thông báo phạm vi sẽ làm trong tuần 2; chưa tạo đơn hàng
hoặc xử lý thanh toán.
