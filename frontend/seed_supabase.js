const { createClient } = require('@supabase/supabase-js');

// These credentials should match your .env
const supabaseUrl = 'https://qcjxlahbckmnjkfemdma.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjanhsYWhiY2ttbmprZmVtZG1hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyNDA4MzQsImV4cCI6MjA4ODgxNjgzNH0.CUIZtPgXS4mXX2WLo80pmKUoLiTy5KlIAC3n--PrhcY';
const supabase = createClient(supabaseUrl, supabaseKey);

const products = [
  {
    name: "Arc Leather Tote",
    description: "Hand-stitched from full-grain Italian leather. Brass hardware, suede lining. Fits a 13\" laptop.",
    price_cents: 48500,
    category: "Accessories",
    tag: "New",
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1280&q=80"],
    stock: 45,
    material: "Full-grain Italian leather",
    featured: true,
    rating: 4.9,
    num_reviews: 128,
    sku: "ATL-001",
    is_active: true
  },
  {
    name: "Linen Oversized Blazer",
    description: "100% European linen. Oversized silhouette, split hem. Dry clean only.",
    price_cents: 32000,
    category: "Apparel",
    tag: "Bestseller",
    images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1280&q=80"],
    stock: 32,
    sizes: ["XS", "S", "M", "L", "XL"],
    material: "100% European linen",
    featured: true,
    rating: 4.7,
    num_reviews: 94,
    sku: "ATL-002",
    is_active: true
  },
  {
    name: "Ceramic Ritual Set",
    description: "Hand-thrown ceramic vessels in matte obsidian glaze. Each piece is unique.",
    price_cents: 19500,
    category: "Lifestyle",
    tag: "New",
    images: ["https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1280&q=80"],
    stock: 18,
    material: "Stoneware ceramic",
    featured: true,
    rating: 5.0,
    num_reviews: 67,
    sku: "ATL-003",
    is_active: true
  },
  {
    name: "Silk Slip Dress",
    description: "Bias-cut silk charmeuse, adjustable straps, deep V-back. Machine wash cold.",
    price_cents: 54000,
    category: "Apparel",
    tag: "Limited",
    images: ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1280&q=80"],
    stock: 12,
    sizes: ["XS", "S", "M", "L"],
    material: "100% silk charmeuse",
    featured: true,
    rating: 4.6,
    num_reviews: 89,
    sku: "ATL-005",
    is_active: true
  },
  {
    name: "Obsidian Sunglasses",
    description: "Acetate frames hand-polished in Italy. UV400 lenses. Minimal logo placement.",
    price_cents: 26500,
    category: "Accessories",
    tag: "",
    images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1280&q=80"],
    stock: 60,
    material: "Italian acetate",
    featured: true,
    rating: 4.8,
    num_reviews: 203,
    sku: "ATL-004",
    is_active: true
  }
];

async function seed() {
  try {
    console.log('--- ATELIER SUPABASE SEEDER ---');
    
    // 1. Get or Create Organization
    const { data: orgs, error: orgError } = await supabase.from('organizations').select('id').limit(1);
    if (orgError) {
      console.error('Error fetching org:', orgError.message);
      console.log('Action Needed: Make sure you ran the SQL from implementation_plan.md in your Supabase SQL Editor.');
      return;
    }
    
    let orgId;
    if (!orgs || orgs.length === 0) {
       console.log('Creating "Atelier Luxury" organization...');
       const { data: newOrg, error: createOrgError } = await supabase
         .from('organizations')
         .insert({ name: 'Atelier Luxury', slug: 'atelier-luxury' })
         .select()
         .single();
       if (createOrgError) throw createOrgError;
       orgId = newOrg.id;
    } else {
       orgId = orgs[0].id;
    }

    console.log(`Using Org ID: ${orgId}`);

    // 2. Clear existing entries to avoid orphaned rows during redesign (optional)
    // await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000');

    // 3. Upsert Products
    const seededProducts = products.map(p => ({ ...p, organization_id: orgId }));
    console.log(`Seeding ${seededProducts.length} items...`);
    
    const { error: seedError } = await supabase
      .from('products')
      .upsert(seededProducts, { onConflict: 'sku' });

    if (seedError) throw seedError;
    
    console.log('✅ DATABASE SUCCESSFULLY SEEDED');
    console.log('Refresh your browser to see the luxury collection.');

  } catch (err) {
    console.error('Fatal Seed Error:', err.message);
  }
}

seed();
