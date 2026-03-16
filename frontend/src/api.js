import { supabase } from './supabaseClient';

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

// ── Auth (Uses AuthContext mainly, but kept for compatibility) ─────────────
export const authAPI = {
  me: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return { data: { user } };
  }
};

// ── Products ───────────────────────────────────────────────────────────────
export const productsAPI = {
  list: async ({ category, search, page = 1, limit = 12, sort = '-created_at' }) => {
    let query = supabase.from('products').select('*', { count: 'exact' }).eq('is_active', true);

    if (category && category !== 'All') query = query.eq('category', category);
    if (search) query = query.ilike('name', `%${search}%`);

    const orderField = sort.startsWith('-') ? sort.slice(1) : sort;
    query = query.order(orderField, { ascending: !sort.startsWith('-') });

    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, count, error } = await query;
    if (error) throw error;

    return {
      data: {
        products: data.map(mapProduct),
        total: count,
        page,
        pages: Math.ceil(count / limit)
      }
    };
  },

  featured: async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .eq('featured', true)
      .limit(8);
    if (error) throw error;
    return { data: data.map(mapProduct) };
  },

  get: async (id) => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return { data: mapProduct(data) };
  }
};

// ── Orders ────────────────────────────────────────────────────────────────
export const ordersAPI = {
  create: async (orderData) => {
    const { data: { user } } = await supabase.auth.getUser();
    const { data: profile } = await supabase.from('profiles').select('default_organization_id').eq('user_id', user.id).single();
    
    if (!profile?.default_organization_id) throw new Error('User has no organization');

    // 1. Create Order
    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert({
        organization_id: profile.default_organization_id,
        user_id: user.id,
        status: 'pending',
        total_cents: Math.round((orderData.totalPrice || 0) * 100),
        currency: 'usd'
      })
      .select()
      .single();
    
    if (orderErr) throw orderErr;

    // 2. Create Order Items
    if (orderData.items && orderData.items.length > 0) {
      const items = orderData.items.map(i => ({
        order_id: order.id,
        product_id: i.product,
        quantity: i.qty,
        unit_price_cents: 0 // In a real app, fetch this from product table
      }));
      const { error: itemsErr } = await supabase.from('order_items').insert(items);
      if (itemsErr) throw itemsErr;
    }

    return { data: order };
  },
  myOrders: async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, product:products(*))')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return { data };
  },
  get: async (id) => {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, product:products(*))')
      .eq('id', id)
      .single();
    if (error) throw error;
    return { data };
  }
};

// ── Payments ──────────────────────────────────────────────────────────────
export const paymentsAPI = {
  createIntent: async (orderId) => {
    // This assumes a Supabase Edge Function named 'payments' is deployed
    const { data, error } = await supabase.functions.invoke('payments', {
      body: { orderId, action: 'create-payment-intent' }
    });
    if (error) throw error;
    return { data };
  },
};

// ── Users ─────────────────────────────────────────────────────────────────
export const usersAPI = {
  profile: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .single();
    if (error) throw error;
    return { data: { ...user, ...profile } };
  },
  updateProfile: async (updates) => {
    const { data: { user } } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('user_id', user.id)
      .select()
      .single();
    if (error) throw error;
    return { data };
  }
};

export default supabase;
