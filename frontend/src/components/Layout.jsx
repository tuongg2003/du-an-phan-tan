import { Link, NavLink, Outlet } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Layout() {
  const { itemCount } = useCart();

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-content">
          <Link className="brand" to="/" aria-label="Bếp Nhà - Trang chủ">
            <span className="brand-mark" aria-hidden="true">
              B
            </span>
            <span>
              <strong>Bếp Nhà</strong>
              <small>Ngon như cơm nhà</small>
            </span>
          </Link>
          <nav className="main-nav" aria-label="Điều hướng chính">
            <NavLink to="/" end>
              Trang chủ
            </NavLink>
            <NavLink to="/menu">Thực đơn</NavLink>
          </nav>
          <Link className="cart-link" to="/cart">
            <span aria-hidden="true">♧</span>
            <span>Giỏ hàng</span>
            <span className="cart-count" aria-label={`${itemCount} món`}>
              {itemCount}
            </span>
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <div>
            <strong>Bếp Nhà</strong>
            <p>Món ngon mỗi ngày, ấm lòng như bữa cơm nhà.</p>
          </div>
          <span>© 2026 Bếp Nhà · Làm bằng cả tấm lòng</span>
        </div>
      </footer>
    </div>
  );
}
