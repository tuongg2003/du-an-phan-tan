import { Link } from "react-router-dom";

export default function CheckoutPage() {
  return (
    <div className="container page-content">
      <div className="empty-cart">
        <span className="eyebrow">Bước tiếp theo</span>
        <h1>Đặt món sẽ sớm có mặt</h1>
        <p>
          Giỏ hàng của bạn đã được lưu. Biểu mẫu xác nhận đơn sẽ được hoàn thiện
          trong tuần 2 của dự án.
        </p>
        <Link className="primary-button" to="/cart">
          Quay lại giỏ hàng <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
