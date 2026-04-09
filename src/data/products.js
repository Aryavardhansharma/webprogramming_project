const products = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    category: "Audio",
    price: 299.99,
    rating: 4.8,
    reviews: 1240,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    description:
      "Experience studio-quality sound with our flagship wireless headphones. 40-hour battery life, premium comfort, and industry-leading noise cancellation.",
    badge: "Best Seller",
    inStock: true,
  },
  {
    id: 2,
    name: "Mechanical Keyboard RGB",
    category: "Computing",
    price: 149.99,
    rating: 4.6,
    reviews: 876,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
    description:
      "Tactile Cherry MX switches, full RGB backlighting with 16M colors, and a compact tenkeyless design built for gamers and typists alike.",
    badge: "New",
    inStock: true,
  },
  {
    id: 3,
    name: "Ultra-Wide Curved Monitor",
    category: "Computing",
    price: 599.99,
    rating: 4.7,
    reviews: 532,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
    description:
      "34-inch curved IPS panel, 144Hz refresh rate, 1ms response time. Transform your workflow and gaming with this immersive ultrawide display.",
    badge: "Top Rated",
    inStock: true,
  },
  {
    id: 4,
    name: "Smart Fitness Watch",
    category: "Wearables",
    price: 249.99,
    rating: 4.5,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    description:
      "Track your heart rate, sleep, workouts, and more. 7-day battery, GPS, and water resistance up to 50m. Syncs seamlessly with iOS and Android.",
    badge: null,
    inStock: true,
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    category: "Audio",
    price: 89.99,
    rating: 4.4,
    reviews: 3400,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    description:
      "360° surround sound in a rugged, waterproof body. 24-hour battery life, built-in mic for calls, and USB-C fast charging.",
    badge: null,
    inStock: false,
  },
  {
    id: 6,
    name: "4K Action Camera",
    category: "Camera",
    price: 399.99,
    rating: 4.9,
    reviews: 710,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
    description:
      "Capture life in stunning 4K/60fps. HyperSmooth stabilization, waterproof to 10m without a case, voice control, and night mode.",
    badge: "Hot",
    inStock: true,
  },
  {
    id: 7,
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 449.99,
    rating: 4.6,
    reviews: 980,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    description:
      "Lumbar support, adjustable armrests, mesh back, and breathable fabric. Designed for 8+ hours of comfortable, pain-free productivity.",
    badge: "New",
    inStock: true,
  },
  {
    id: 8,
    name: "Wireless Charging Pad",
    category: "Accessories",
    price: 39.99,
    rating: 4.3,
    reviews: 5600,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
    description:
      "15W fast wireless charging compatible with all Qi devices. Slim profile, LED indicator, and a premium anti-slip surface.",
    badge: null,
    inStock: true,
  },
];

export const categories = ["All", "Audio", "Computing", "Wearables", "Camera", "Furniture", "Accessories"];

export default products;
