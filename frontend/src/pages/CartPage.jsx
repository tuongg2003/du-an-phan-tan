import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../data/menuItems.js";

export default function CartPage() {
  const { items, total, updateQuantity, removeItem } = useCart();

  return (
    <div className="container page-content cart-page">
      <div className="page-intro">
        <span className="eyebrow">Sắp thành bữa ngon</span>
        <h1>Giỏ hàng của bạn</h1>
        <p>Kiểm tra lại món ăn trước khi tiếp tục.</p>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-cart-icon" aria-hidden="true">
            ♧
          </span>
          <h2>Giỏ hàng đang trống</h2>
          <p>Chọn vài món ngon từ thực đơn để bắt đầu nhé.</p>
          <Link className="primary-button" to="/menu">
            Xem thực đơn <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img
                  className="cart-item-image"
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                />
                <div className="cart-item-info">
                  <span className="food-category">{item.category}</span>
                  <h2>{item.name}</h2>
                  <strong>{formatPrice(item.price)}</strong>
                </div>
                <div className="quantity-control" aria-label="Số lượng">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                    aria-label={`Giảm số lượng ${item.name}`}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                    aria-label={`Tăng số lượng ${item.name}`}
                  >
                    +
                  </button>
                </div>
                <strong className="cart-item-total">
                  {formatPrice(item.price * item.quantity)}
                </strong>
                <button
                  className="remove-button"
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Xóa ${item.name} khỏi giỏ hàng`}
                >
                  Xóa
                </button>
              </article>
            ))}
            <Link className="continue-link" to="/menu">
              ← Tiếp tục chọn món
            </Link>
          </div>

          <aside className="cart-summary">
            <h2>Tóm tắt đơn hàng</h2>
            <div>
              <span>Tạm tính</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <div>
              <span>Phí giao hàng</span>
              <span className="muted-text">Tính sau</span>
            </div>
            <div className="summary-total">
              <span>Tổng cộng</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button className="primary-button checkout-button" type="button">
              Tiếp tục đặt món <span aria-hidden="true">→</span>
            </button>
            <p>Phí giao hàng sẽ được xác nhận ở bước tiếp theo.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
