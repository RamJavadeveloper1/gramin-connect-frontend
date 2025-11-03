// Simulated API: GET /api/categories
export const categories = [
  {
    name: 'Electronics',
    id: 'electronics',
    subcategories: [
      { name: 'Mobiles', id: 'mobiles' },
      { name: 'Laptops', id: 'laptops' }
    ]
  },
  {
    name: 'Dairy',
    id: 'dairy',
    subcategories: [
      { name: 'Milk', id: 'milk' },
      { name: 'Cheese', id: 'cheese' }
    ]
  }
];

// Images for each product type
const images = {
  mobiles: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80",
  laptops: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
  milk: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  cheese: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80"
};

// Simulated API: GET /api/products
export const allProducts = [
  // Mobiles
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `mobiles-${i + 1}`,
    name: `Mobile Phone ${i + 1}`,
    image: images.mobiles,
    price: 10000 + i * 1000,
    category: 'mobiles',
    parent: 'electronics'
  })),
  // Laptops
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `laptops-${i + 1}`,
    name: `Laptop ${i + 1}`,
    image: images.laptops,
    price: 40000 + i * 2000,
    category: 'laptops',
    parent: 'electronics'
  })),
  // Milk
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `milk-${i + 1}`,
    name: `Milk Pack ${i + 1}`,
    image: images.milk,
    price: 40 + i * 2,
    category: 'milk',
    parent: 'dairy'
  })),
  // Cheese
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `cheese-${i + 1}`,
    name: `Cheese Block ${i + 1}`,
    image: images.cheese,
    price: 120 + i * 10,
    category: 'cheese',
    parent: 'dairy'
  })),
];