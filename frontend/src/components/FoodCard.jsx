import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../data/menuItems.js";

export default function FoodCard({ item }) {
  const { addItem } = useCart();

  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img
          className="food-photo"
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
        />
        {item.label && <span className="food-label">{item.label}</span>}
      </div>
      <div className="food-card-content">
        <span className="food-category">{item.category}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="food-card-bottom">
          <strong>{formatPrice(item.price)}</strong>
          <button
            className="add-button"
            type="button"
            onClick={() => addItem(item)}
            aria-label={`Thêm ${item.name} vào giỏ hàng`}
          >
            <span aria-hidden="true">+</span> Thêm món
          </button>
        </div>
      </div>
    </article>
  );
}
