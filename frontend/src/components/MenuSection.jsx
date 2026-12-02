import { useMemo, useState } from "react";
import { categories, menuItems } from "../data/menuItems.js";
import FoodCard from "./FoodCard.jsx";

export default function MenuSection({ compact = false }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tất cả");

  const filteredItems = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("vi");
    return menuItems.filter((item) => {
      const matchesName = item.name.toLocaleLowerCase("vi").includes(query);
      const matchesCategory =
        category === "Tất cả" || item.category === category;
      return matchesName && matchesCategory;
    });
  }, [category, search]);

  const visibleItems = compact ? filteredItems.slice(0, 3) : filteredItems;

  return (
    <section className="menu-section" id="thuc-don">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Tinh hoa Bắc Kạn</span>
          <h2>Đặc sản địa phương</h2>
          <p>Khám phá hương vị núi rừng qua những món ngon truyền thống.</p>
        </div>
        {!compact && (
          <label className="search-field">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Tìm món ăn..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Tìm món ăn"
            />
          </label>
        )}
      </div>

      {!compact && (
        <div className="category-list" aria-label="Lọc theo danh mục">
          {categories.map((item) => (
            <button
              className={`category-button${category === item ? " active" : ""}`}
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      {visibleItems.length > 0 ? (
        <div className="food-grid">
          {visibleItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-search">
          <span aria-hidden="true">⌕</span>
          <h3>Chưa tìm thấy món phù hợp</h3>
          <p>Thử tìm với tên khác hoặc chọn danh mục “Tất cả” nhé.</p>
        </div>
      )}
    </section>
  );
}
