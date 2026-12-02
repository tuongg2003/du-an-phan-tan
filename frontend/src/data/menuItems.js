export const menuItems = [
  {
    id: 1,
    name: "Cơm gà nướng mật ong",
    description: "Đùi gà nướng thơm mềm, ăn cùng cơm dẻo và rau củ.",
    price: 59000,
    category: "Cơm",
    emoji: "🍗",
    label: "Bán chạy",
  },
  {
    id: 2,
    name: "Mì xào bò rau củ",
    description: "Mì vàng dai ngon xào nóng với bò mềm và rau tươi.",
    price: 55000,
    category: "Mì",
    emoji: "🍜",
    label: "Được yêu thích",
  },
  {
    id: 3,
    name: "Cơm sườn nướng",
    description: "Sườn nướng đậm vị, trứng ốp la và nước mắm nhà làm.",
    price: 62000,
    category: "Cơm",
    emoji: "🍖",
    label: "",
  },
  {
    id: 4,
    name: "Phở bò gia truyền",
    description: "Nước dùng ninh xương thanh ngọt, bò tươi thái mỏng.",
    price: 65000,
    category: "Món nước",
    emoji: "🍲",
    label: "",
  },
  {
    id: 5,
    name: "Bún thịt nướng",
    description: "Thịt nướng thơm lừng, bún tươi và nước mắm chua ngọt.",
    price: 52000,
    category: "Món nước",
    emoji: "🥢",
    label: "",
  },
  {
    id: 6,
    name: "Mì xào nấm chay",
    description: "Nấm tươi và rau củ theo mùa, nhẹ nhàng mà đủ vị.",
    price: 49000,
    category: "Mì",
    emoji: "🥗",
    label: "Món chay",
  },
];

export const categories = ["Tất cả", "Cơm", "Mì", "Món nước"];

export function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
}
