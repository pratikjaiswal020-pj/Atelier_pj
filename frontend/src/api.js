// ── Mock Data API (No Backend) ─────────────────────────────────────────────
// All data is served from static mock data. No Supabase or backend required.

const MOCK_PRODUCTS = [
  {
    id: '1',
    name: 'Oversized Silk Coat',
    description: 'A luxuriously soft oversized silk coat, perfect for layering. Expertly crafted with meticulous attention to detail.',
    price_cents: 82500,
    category: 'Apparel',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    ],
    tag: 'bestseller',
    rating: 4.8,
    num_reviews: 124,
    stock: 12,
    is_active: true,
    featured: true,
  },
  {
    id: '2',
    name: 'Cashmere Sweater',
    description: 'Pure cashmere sweater in a relaxed fit. Timeless design meets modern comfort.',
    price_cents: 35000,
    category: 'Apparel',
    images: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?auto=format&fit=crop&w=800&q=80',
    ],
    tag: 'new',
    rating: 4.6,
    num_reviews: 89,
    stock: 25,
    is_active: true,
    featured: true,
  },
  {
    id: '3',
    name: 'Wool Trousers',
    description: 'Impeccably tailored wool trousers with a slim, modern silhouette. A wardrobe essential.',
    price_cents: 22000,
    category: 'Apparel',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
    ],
    tag: '',
    rating: 4.5,
    num_reviews: 67,
    stock: 18,
    is_active: true,
    featured: true,
  },
  {
    id: '4',
    name: 'Leather Belt',
    description: 'Hand-stitched Italian leather belt with a brushed brass buckle. Built to last a lifetime.',
    price_cents: 9500,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    ],
    tag: '',
    rating: 4.9,
    num_reviews: 203,
    stock: 40,
    is_active: true,
    featured: true,
  },
  {
    id: '5',
    name: 'Silk Blouse',
    description: 'Flowing silk blouse with a relaxed drape. Effortlessly elegant for any occasion.',
    price_cents: 18500,
    category: 'Apparel',
    images: [
      'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    ],
    tag: 'limited',
    rating: 4.7,
    num_reviews: 56,
    stock: 3,
    is_active: true,
    featured: true,
  },
  {
    id: '6',
    name: 'Linen Summer Dress',
    description: 'Breathable linen dress in a flattering A-line cut. Perfect for warm evenings.',
    price_cents: 28000,
    category: 'Apparel',
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
    ],
    tag: 'new',
    rating: 4.4,
    num_reviews: 34,
    stock: 15,
    is_active: true,
    featured: false,
  },
  {
    id: '7',
    name: 'Canvas Tote Bag',
    description: 'Oversized canvas tote with reinforced leather handles. Your everyday essential.',
    price_cents: 12000,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    ],
    tag: '',
    rating: 4.3,
    num_reviews: 78,
    stock: 30,
    is_active: true,
    featured: false,
  },
  {
    id: '8',
    name: 'Merino Wool Scarf',
    description: 'Ultra-soft merino wool scarf in a versatile neutral tone.',
    price_cents: 7500,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80',
    ],
    tag: '',
    rating: 4.6,
    num_reviews: 45,
    stock: 50,
    is_active: true,
    featured: false,
  },
  {
    id: '9',
    name: 'Ceramic Vase Set',
    description: 'Hand-thrown ceramic vases in earthy tones. A statement piece for any interior.',
    price_cents: 16500,
    category: 'Lifestyle',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    ],
    tag: '',
    rating: 4.8,
    num_reviews: 92,
    stock: 8,
    is_active: true,
    featured: false,
  },
  {
    id: '10',
    name: 'Soy Candle Trio',
    description: 'Three hand-poured soy candles in signature Atelier scents: Cedar, Jasmine, and Sage.',
    price_cents: 5500,
    category: 'Lifestyle',
    images: [
      'https://images.unsplash.com/photo-1602028915047-37269d1a73f7?auto=format&fit=crop&w=800&q=80',
    ],
    tag: 'bestseller',
    rating: 4.9,
    num_reviews: 310,
    stock: 60,
    is_active: true,
    featured: true,
  },
  {
    id: '11',
    name: 'Tailored Blazer',
    description: 'A sharp, modern blazer crafted from Italian wool. Perfect for the office or a night out.',
    price_cents: 45000,
    category: 'Apparel',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
    ],
    tag: '',
    rating: 4.7,
    num_reviews: 41,
    stock: 10,
    is_active: true,
    featured: false,
  },
  {
    id: '12',
    name: 'Cotton Pajama Set',
    description: 'Premium organic cotton pajama set. Unmatched softness for restful nights.',
    price_cents: 14500,
    category: 'Lifestyle',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
    ],
    tag: 'new',
    rating: 4.5,
    num_reviews: 28,
    stock: 20,
    is_active: true,
    featured: false,
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────
const mapProduct = (p) => ({
  _id: p.id,
  name: p.name,
  description: p.description,
  price: p.price_cents / 100,
  category: p.category || 'Uncategorized',
  images: Array.isArray(p.images) ? p.images : (p.images ? [p.images] : ['https://via.placeholder.com/600x800?text=No+Image']),
  tag: p.tag || '',
  rating: p.rating || 0,
  numReviews: p.num_reviews || 0,
  stock: p.stock || 0,
  active: p.is_active
});

// Simulate async delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// ── Auth (mock, no-op) ────────────────────────────────────────────────────
export const authAPI = {
  me: async () => {
    return { data: { user: null } };
  }
};

// ── Products ───────────────────────────────────────────────────────────────
export const productsAPI = {
  list: async ({ category, search, page = 1, limit = 12, sort = '-created_at' }) => {
    await delay(400);
    
    let filtered = MOCK_PRODUCTS.filter(p => p.is_active);

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    // Sort
    if (sort === 'price_cents') {
      filtered.sort((a, b) => a.price_cents - b.price_cents);
    } else if (sort === '-price_cents') {
      filtered.sort((a, b) => b.price_cents - a.price_cents);
    }
    // Default: keep original order (newest)

    const total = filtered.length;
    const from = (page - 1) * limit;
    const to = from + limit;
    const paged = filtered.slice(from, to);

    return {
      data: {
        products: paged.map(mapProduct),
        total,
        page,
        pages: Math.ceil(total / limit)
      }
    };
  },

  featured: async () => {
    await delay(400);
    const featured = MOCK_PRODUCTS.filter(p => p.is_active && p.featured);
    return { data: featured.map(mapProduct) };
  },

  get: async (id) => {
    await delay(300);
    const product = MOCK_PRODUCTS.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return { data: mapProduct(product) };
  }
};

// ── Orders (mock) ────────────────────────────────────────────────────────
export const ordersAPI = {
  create: async (orderData) => {
    await delay(800);
    return {
      data: {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        status: 'pending',
        total_cents: Math.round((orderData.totalPrice || 0) * 100),
        created_at: new Date().toISOString(),
      }
    };
  },
  myOrders: async () => {
    await delay(500);
    return { data: [] };
  },
  get: async (id) => {
    await delay(500);
    return { data: { id, status: 'pending' } };
  }
};

// ── Payments (mock) ──────────────────────────────────────────────────────
export const paymentsAPI = {
  createIntent: async (orderId) => {
    await delay(500);
    return { data: { clientSecret: 'mock_secret' } };
  },
};

// ── Users (mock) ─────────────────────────────────────────────────────────
export const usersAPI = {
  profile: async () => {
    await delay(300);
    return { data: { full_name: 'Guest User', email: 'guest@atelier.com' } };
  },
  updateProfile: async (updates) => {
    await delay(300);
    return { data: updates };
  }
};
