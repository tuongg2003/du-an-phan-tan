export default function FoodArt({ item, className = "" }) {
  return (
    <div
      className={`food-art food-art-${item.id} ${className}`.trim()}
      role="img"
      aria-label={item.name}
    >
      <span className="food-art-sun" aria-hidden="true" />
      <span className="food-art-emoji" aria-hidden="true">
        {item.emoji}
      </span>
      <span className="food-art-sparkle" aria-hidden="true">
        ✦
      </span>
    </div>
  );
}
