import { Link } from "react-router-dom";
import MenuSection from "../components/MenuSection.jsx";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-kicker">Hương vị núi rừng Đông Bắc</span>
            <h1>
              Đặc sản Bắc Kạn,
              <br />
              <em>đậm vị quê nhà.</em>
            </h1>
            <p>
              Khám phá cá nướng Ba Bể, miến dong Na Rì và những món ngon truyền
              thống của người Tày.
            </p>
            <Link className="primary-button" to="/menu">
              Khám phá thực đơn <span aria-hidden="true">→</span>
            </Link>
            <div className="hero-note">
              <span className="note-icon" aria-hidden="true">
                ✦
              </span>
              <span>Chuẩn bị tươi mỗi ngày · Giao tận nơi</span>
            </div>
          </div>
          <div
            className="hero-visual"
            role="img"
            aria-label="Phong cảnh hồ Ba Bể, Bắc Kạn"
          />
        </div>
        <div className="hero-decoration" aria-hidden="true" />
      </section>

      <div className="container">
        <div className="promise-row">
          <div>
            <span className="promise-icon" aria-hidden="true">
              ♧
            </span>
            <span>
              <strong>Nguyên liệu tươi</strong>
              <small>Chọn lọc mỗi ngày</small>
            </span>
          </div>
          <div>
            <span className="promise-icon" aria-hidden="true">
              ♨
            </span>
            <span>
              <strong>Nấu khi bạn gọi</strong>
              <small>Nóng hổi, tròn vị</small>
            </span>
          </div>
          <div>
            <span className="promise-icon" aria-hidden="true">
              ♡
            </span>
            <span>
              <strong>Thân quen, tử tế</strong>
              <small>Như bữa cơm gia đình</small>
            </span>
          </div>
        </div>
        <MenuSection compact />
      </div>
    </>
  );
}
