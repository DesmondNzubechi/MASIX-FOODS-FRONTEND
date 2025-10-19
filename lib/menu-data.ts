export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: "rice" | "soup" | "combo" | "veg"
  featured?: boolean
  rating: number
  reviewCount: number
  addOns?: string[]
  portionSizes?: string[]
}

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Jollof Rice",
    description: "Spicy West African rice dish cooked in a rich tomato sauce with aromatic spices",
    price: 2500,
    image: "/jollof-rice-in-package.jpg",
    category: "rice",
    featured: true,
    rating: 4.8,
    reviewCount: 124,
    addOns: ["Chicken", "Beef", "Fish", "Plantain"],
    portionSizes: ["Small", "Medium", "Large"],
  },
  {
    id: "2",
    name: "Fried Rice",
    description: "Colorful fried rice with mixed vegetables, liver, and your choice of protein",
    price: 2800,
    image: "/fried-rice-in-package.jpg",
    category: "rice",
    featured: true,
    rating: 4.7,
    reviewCount: 98,
    addOns: ["Chicken", "Beef", "Fish", "Plantain"],
    portionSizes: ["Small", "Medium", "Large"],
  },
  {
    id: "3",
    name: "Chicken Soup",
    description: "Hearty chicken soup with fresh vegetables and traditional spices",
    price: 3200,
    image: "/chicken-soup-in-package.jpg",
    category: "soup",
    rating: 4.9,
    reviewCount: 156,
    addOns: ["Extra Chicken", "Yam", "Plantain"],
    portionSizes: ["Small", "Medium", "Large"],
  },
  {
    id: "4",
    name: "Vegetable Soup",
    description: "Nutritious vegetable soup packed with leafy greens and assorted meats",
    price: 3000,
    image: "/vegetable-soup-in-package.jpg",
    category: "soup",
    rating: 4.6,
    reviewCount: 87,
    addOns: ["Beef", "Fish", "Stockfish"],
    portionSizes: ["Small", "Medium", "Large"],
  },
  {
    id: "5",
    name: "Egusi Soup",
    description: "Traditional melon seed soup with spinach and assorted proteins",
    price: 3500,
    image: "/egusi-soup-in-package.jpg",
    category: "soup",
    featured: true,
    rating: 4.9,
    reviewCount: 203,
    addOns: ["Beef", "Fish", "Stockfish", "Snail"],
    portionSizes: ["Small", "Medium", "Large"],
  },
  {
    id: "6",
    name: "Ofada Rice",
    description: "Local unpolished rice served with spicy ayamase sauce",
    price: 3200,
    image: "/ofada-rice-in-package.jpg",
    category: "rice",
    rating: 4.7,
    reviewCount: 112,
    addOns: ["Chicken", "Beef", "Fish", "Plantain"],
    portionSizes: ["Small", "Medium", "Large"],
  },
  {
    id: "7",
    name: "Vegetable Fried Rice",
    description: "Healthy fried rice loaded with fresh vegetables and minimal oil",
    price: 2600,
    image: "/vegetable-fried-rice-package.jpg",
    category: "veg",
    rating: 4.5,
    reviewCount: 76,
    addOns: ["Tofu", "Mushrooms", "Extra Vegetables"],
    portionSizes: ["Small", "Medium", "Large"],
  },
  {
    id: "8",
    name: "Mixed Vegetable Soup",
    description: "Light and nutritious soup with assorted fresh vegetables",
    price: 2800,
    image: "/mixed-veg-soup-package.jpg",
    category: "veg",
    rating: 4.4,
    reviewCount: 64,
    addOns: ["Tofu", "Mushrooms"],
    portionSizes: ["Small", "Medium", "Large"],
  },
  {
    id: "9",
    name: "Rice & Chicken Combo",
    description: "Jollof rice with grilled chicken, plantain, and coleslaw",
    price: 4500,
    image: "/rice-chicken-combo-package.jpg",
    category: "combo",
    featured: true,
    rating: 4.9,
    reviewCount: 187,
    portionSizes: ["Regular", "Large"],
  },
  {
    id: "10",
    name: "Soup & Swallow Combo",
    description: "Your choice of soup with pounded yam or eba",
    price: 4200,
    image: "/soup-swallow-combo-package.jpg",
    category: "combo",
    rating: 4.8,
    reviewCount: 145,
    portionSizes: ["Regular", "Large"],
  },
]

export interface Review {
  id: string
  menuItemId: string
  userName: string
  userAvatar: string
  rating: number
  comment: string
  date: string
}

export const reviews: Review[] = [
  {
    id: "r1",
    menuItemId: "1",
    userName: "Chioma Adeyemi",
    userAvatar: "/customer-sarah.jpg",
    rating: 5,
    comment: "Best jollof rice I've had in Lagos! The spice level is perfect and the rice is always fluffy.",
    date: "2024-01-15",
  },
  {
    id: "r2",
    menuItemId: "1",
    userName: "Tunde Okafor",
    userAvatar: "/customer-michael.jpg",
    rating: 5,
    comment: "Absolutely delicious! Reminds me of my mother's cooking. Will definitely order again.",
    date: "2024-01-10",
  },
  {
    id: "r3",
    menuItemId: "1",
    userName: "Amaka Johnson",
    userAvatar: "/customer-sarah.jpg",
    rating: 4,
    comment: "Very good jollof rice. Would love a bit more chicken next time.",
    date: "2024-01-05",
  },
]
