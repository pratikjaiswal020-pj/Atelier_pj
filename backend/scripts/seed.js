require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');

const products = [
  {
    title: "Arc Leather Tote",
    description: "Hand-stitched from full-grain Italian leather. Brass hardware, suede lining. Fits a 13\" laptop with room for daily essentials.",
    price: 485,
    category: "Bags",
    tag: "New",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80"
    ],
    stock: 45,
    material: "Full-grain Italian leather",
    featured: true,
    rating: 4.9,
    numReviews: 128,
    sku: "ATL-001"
  },
  {
    title: "Linen Oversized Blazer",
    description: "100% European linen. Oversized silhouette, split hem, single chest pocket. Dry clean only.",
    price: 320,
    category: "Clothing",
    tag: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4d9b?w=600&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80"
    ],
    stock: 32,
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "100% European linen",
    featured: true,
    rating: 4.7,
    numReviews: 94,
    sku: "ATL-002"
  },
  {
    title: "Ceramic Ritual Set",
    description: "Hand-thrown ceramic vessels in matte obsidian glaze. Each piece is unique and may vary slightly in form.",
    price: 195,
    category: "Home",
    tag: "New",
    images: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
    ],
    stock: 18,
    material: "Stoneware ceramic",
    featured: false,
    rating: 5.0,
    numReviews: 67,
    sku: "ATL-003"
  },
  {
    title: "Obsidian Sunglasses",
    description: "Acetate frames hand-polished in Italy. UV400 lenses. Minimal logo placement.",
    price: 265,
    category: "Accessories",
    tag: "",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80"
    ],
    stock: 60,
    material: "Italian acetate",
    featured: false,
    rating: 4.8,
    numReviews: 203,
    sku: "ATL-004"
  },
  {
    title: "Silk Slip Dress",
    description: "Bias-cut silk charmeuse, adjustable straps, deep V-back. Machine wash cold.",
    price: 540,
    category: "Clothing",
    tag: "Limited",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80"
    ],
    stock: 12,
    sizes: ["XS", "S", "M", "L"],
    material: "100% silk charmeuse",
    featured: true,
    rating: 4.6,
    numReviews: 89,
    sku: "ATL-005"
  },
  {
    title: "Brass Desk Objects",
    description: "Paperweight, letter opener, card holder. Cast from recycled brass with an aged patina finish.",
    price: 145,
    category: "Home",
    tag: "",
    images: [
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&q=80",
      "https://images.unsplash.com/photo-1493934558415-9d19f0b2b4d2?w=600&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80"
    ],
    stock: 28,
    material: "Recycled brass",
    featured: false,
    rating: 4.9,
    numReviews: 45,
    sku: "ATL-006"
  },
  {
    title: "Raw Edge Denim",
    description: "Selvedge denim from Kojima, Japan. Raw hem, one wash. Slim hip, relaxed below the knee.",
    price: 290,
    category: "Clothing",
    tag: "New",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
      "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=600&q=80",
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80"
    ],
    stock: 40,
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "Japanese selvedge denim",
    featured: false,
    rating: 4.5,
    numReviews: 176,
    sku: "ATL-007"
  },
  {
    title: "Sculptural Vase",
    description: "Wheel-thrown stoneware, hand-applied sand glaze. Fits stems up to 18 inches.",
    price: 220,
    category: "Home",
    tag: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&q=80",
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&q=80",
      "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&q=80"
    ],
    stock: 22,
    material: "Stoneware",
    featured: true,
    rating: 4.8,
    numReviews: 52,
    sku: "ATL-008"
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/atelier');
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    const created = await Product.insertMany(products);
    console.log(`✅ Seeded ${created.length} products`);

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@atelier.com' });
    if (!adminExists) {
      await User.create({ name: 'Admin', email: 'admin@atelier.com', password: 'admin123', role: 'admin' });
      console.log('✅ Admin user created: admin@atelier.com / admin123');
    }

    console.log('🌱 Database seeded successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
