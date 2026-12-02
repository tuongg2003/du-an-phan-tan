import MenuSection from "../components/MenuSection.jsx";

export default function MenuPage() {
  return (
    <div className="container page-content">
      <div className="page-intro">
        <span className="eyebrow">Thực đơn Bếp Nhà</span>
        <h1>Đặc sản Bắc Kạn</h1>
        <p>Tìm món yêu thích hoặc lọc theo nhóm đặc sản địa phương.</p>
      </div>
      <MenuSection />
    </div>
  );
}
