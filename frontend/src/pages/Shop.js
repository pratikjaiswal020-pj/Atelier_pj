import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useBreakpoints } from '../hooks/useMediaQuery';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import ProductCard from '../components/ProductCard';
import Button from '../components/ui/Button';
import Drawer from '../components/ui/Drawer';
import Skeleton from '../components/ui/Skeleton';
import DualRangeSlider from '../components/ui/DualRangeSlider';

import { productsAPI } from '../api';

const CATEGORIES = ['All', 'Apparel', 'Accessories', 'Lifestyle'];
const SORTS = ['Newest', 'Price: Low to High', 'Price: High to Low'];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isMobile, isDesktop } = useBreakpoints();
  const location = useLocation();
  
  const currentCategory = searchParams.get('category') || 'All';
  const currentSort = searchParams.get('sort') || 'Newest';
  const searchQuery = searchParams.get('q') || '';
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);

  const [loaderRef, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });

  const fetchProducts = useCallback(async (pageNum, reset = false) => {
    setLoading(true);
    try {
      const sortMap = {
        'Newest': '-created_at',
        'Price: Low to High': 'price_cents',
        'Price: High to Low': '-price_cents'
      };

      const result = await productsAPI.list({
        category: currentCategory === 'All' ? undefined : currentCategory,
        search: searchQuery,
        page: pageNum,
        sort: sortMap[currentSort] || '-created_at'
      });

      if (reset) {
        setProducts(result.data.products);
      } else {
        setProducts(prev => [...prev, ...result.data.products]);
      }
      setTotal(result.data.total);
      setHasMore(result.data.page < result.data.pages);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  }, [currentCategory, currentSort, searchQuery]);

  useEffect(() => {
    setPage(1);
    fetchProducts(1, true);
  }, [currentCategory, currentSort, searchQuery, fetchProducts]);

  useEffect(() => {
    if (isIntersecting && hasMore && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchProducts(nextPage);
    }
  }, [isIntersecting, hasMore, loading, page, fetchProducts]);

  const handleCategoryChange = (cat) => {
    searchParams.set('category', cat);
    setSearchParams(searchParams);
  };

  const containerStyle = {
    padding: `${T.spacing[128]} ${isMobile ? T.spacing[32] : T.spacing[64]}`,
    backgroundColor: T.colors.chalk,
    minHeight: '100vh',
  };

  const filterBarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: T.spacing[64],
    borderBottom: '1px solid #EEE',
    paddingBottom: T.spacing[24],
    position: 'sticky',
    top: '80px',
    backgroundColor: T.colors.chalk,
    zIndex: 10,
  };

  const productGridStyle = {
    display: 'grid',
    gridTemplateColumns: viewMode === 'list' 
      ? '1fr' 
      : isMobile ? '1fr' : (isDesktop ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)'),
    gap: T.spacing[32],
  };

  return (
    <div style={containerStyle}>
      {/* HEADER */}
      <div style={{ marginBottom: T.spacing[64] }}>
        <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['4xl'], marginBottom: T.spacing[16], fontWeight: '400' }}>
          {currentCategory === 'All' ? 'Everything' : currentCategory}
        </h1>
        <p style={{ color: T.colors.mist, fontSize: T.typography.size.sm }}>
          Showing {products.length} {total > 0 ? `of ${total}` : ''} results
        </p>
      </div>

      {/* FILTER BAR */}
      <div style={filterBarStyle}>
        <div style={{ display: 'flex', gap: T.spacing[32], position: 'relative' }}>
          {CATEGORIES.map(cat => (
            <button 
              key={cat} 
              onClick={() => handleCategoryChange(cat)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: T.typography.size.xs,
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: currentCategory === cat ? T.colors.obs : T.colors.mist,
                padding: '8px 0',
                position: 'relative',
                transition: T.transitions.base,
              }}
            >
              {cat}
              {currentCategory === cat && (
                <div style={{ 
                  position: 'absolute', 
                  bottom: 0, 
                  left: 0, 
                  width: '100%', 
                  height: '1px', 
                  backgroundColor: T.colors.obs,
                  animation: 'slideIn 300ms ease'
                }} />
              )}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: T.spacing[24], alignItems: 'center' }}>
          <button 
            onClick={() => setIsFilterDrawerOpen(true)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: T.typography.size.xs, fontWeight: '600', textTransform: 'uppercase' }}
          >
            Filters
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 21v-7m0-4V3m8 18v-11m0-4V3m8 18v-3m0-4V3m-10 6h4m12 8h4m-20-10h4" />
            </svg>
          </button>

          <div style={{ width: '1px', height: '16px', backgroundColor: '#EEE' }} />

          <select 
            value={currentSort}
            onChange={(e) => {
              searchParams.set('sort', e.target.value);
              setSearchParams(searchParams);
            }}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: T.typography.fonts.body,
              fontSize: T.typography.size.xs,
              textTransform: 'uppercase',
              fontWeight: '600',
              outline: 'none',
            }}
          >
            {SORTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {!isMobile && (
            <>
              <div style={{ width: '1px', height: '16px', backgroundColor: '#EEE' }} />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  onClick={() => setViewMode('grid')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: viewMode === 'grid' ? T.colors.obs : T.colors.mist }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                  </svg>
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: viewMode === 'list' ? T.colors.obs : T.colors.mist }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div style={productGridStyle}>
        {products.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
        {loading && Array(4).fill(0).map((_, i) => (
          <div key={`skeleton-${i}`}>
            <Skeleton height="400px" style={{ marginBottom: T.spacing[16] }} />
            <Skeleton width="60%" style={{ marginBottom: T.spacing[8] }} />
            <Skeleton width="40%" />
          </div>
        ))}
      </div>

      {/* INFINITE SCROLL LOADER */}
      <div ref={loaderRef} style={{ height: '40px', marginTop: T.spacing[32] }} />

      {/* FILTER DRAWER */}
      <Drawer 
        isOpen={isFilterDrawerOpen} 
        onClose={() => setIsFilterDrawerOpen(false)} 
        title="REFINE BY"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[48], marginTop: T.spacing[24] }}>
          <div>
            <h4 style={{ fontSize: '12px', letterSpacing: '0.1em', marginBottom: T.spacing[24], fontWeight: '600' }}>PRICE RANGE</h4>
            <DualRangeSlider 
              min={0} 
              max={1000} 
              onChange={({ min, max }) => console.log(min, max)} 
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: T.spacing[12], color: T.colors.mist, fontSize: T.typography.size.xs }}>
              <span>$0</span>
              <span>$1000</span>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '12px', letterSpacing: '0.1em', marginBottom: T.spacing[24], fontWeight: '600' }}>SIZE</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                <button 
                  key={size}
                  style={{ 
                    border: '1px solid #EEE', 
                    background: 'none', 
                    padding: '12px 0', 
                    fontSize: '11px', 
                    cursor: 'pointer',
                    transition: T.transitions.fast
                  }}
                  onMouseEnter={(e) => e.target.style.borderColor = T.colors.obs}
                  onMouseLeave={(e) => e.target.style.borderColor = '#EEE'}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: T.spacing[32] }}>
            <Button style={{ width: '100%' }} onClick={() => setIsFilterDrawerOpen(false)}>Apply Filters</Button>
            <Button variant="ghost" style={{ width: '100%', marginTop: T.spacing[16] }} onClick={() => {}}>Clear All</Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default Shop;
