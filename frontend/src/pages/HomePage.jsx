import { Link } from "react-router-dom";
import MenuSection from "../components/MenuSection.jsx";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-kicker">Bữa ngon, niềm vui trọn vẹn</span>
            <h1>
              Món nhà nấu,
              <br />
              <em>ấm lòng mỗi ngày.</em>
            </h1>
            <p>
              Nguyên liệu tươi ngon, công thức thân quen và chút yêu thương
              trong từng món ăn.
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
            aria-label="Minh họa bữa cơm nhà với món ăn tươi ngon"
          >
            <div className="hero-table">
              <span className="hero-plate hero-plate-main" aria-hidden="true">
                🍚
              </span>
              <span className="hero-plate hero-plate-side" aria-hidden="true">
                🥗
              </span>
              <span className="hero-plate hero-plate-small" aria-hidden="true">
                🍲
              </span>
            </div>
            <div className="hero-sticker">
              <span>Vị ngon</span>
              <strong>như nhà</strong>
            </div>
          </div>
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
