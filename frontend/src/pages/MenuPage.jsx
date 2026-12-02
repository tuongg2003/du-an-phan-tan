import MenuSection from "../components/MenuSection.jsx";

export default function MenuPage() {
  return (
    <div className="container page-content">
      <div className="page-intro">
        <span className="eyebrow">Thực đơn Bếp Nhà</span>
        <h1>Món ngon đang chờ bạn</h1>
        <p>Tìm kiếm món yêu thích hoặc chọn danh mục để khám phá.</p>
      </div>
      <MenuSection />
    </div>
  );
}
