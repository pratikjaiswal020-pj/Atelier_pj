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
  const [pillarLeft, setPillarLeft] = useState(0);
  const [pillarWidth, setPillarWidth] = useState(0);
  const catRefs = useRef([]);
  const [sortOpen, setSortOpen] = useState(false);

  const [loaderRef, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });

  // Animate filter pill position
  useEffect(() => {
    const idx = CATEGORIES.indexOf(currentCategory);
    if (idx >= 0 && catRefs.current[idx]) {
      const el = catRefs.current[idx];
      const parent = el.parentElement.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      setPillarLeft(rect.left - parent.left);
      setPillarWidth(rect.width);
    }
  }, [currentCategory]);

  const fetchProducts = useCallback(async (pageNum, reset = false) => {
    setLoading(true);
    try {
      const sortMap = { 'Newest': '-created_at', 'Price: Low to High': 'price_cents', 'Price: High to Low': '-price_cents' };
      const result = await productsAPI.list({
        category: currentCategory === 'All' ? undefined : currentCategory,
        search: searchQuery,
        page: pageNum,
        sort: sortMap[currentSort] || '-created_at',
      });
      setProducts(prev => reset ? result.data.products : [...prev, ...result.data.products]);
      setTotal(result.data.total);
      setHasMore(result.data.page < result.data.pages);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  }, [currentCategory, currentSort, searchQuery]);

  useEffect(() => { setPage(1); fetchProducts(1, true); }, [currentCategory, currentSort, searchQuery, fetchProducts]);

  useEffect(() => {
    if (isIntersecting && hasMore && !loading) {
      const next = page + 1;
      setPage(next);
      fetchProducts(next);
    }
  }, [isIntersecting, hasMore, loading, page, fetchProducts]);

  const handleCategoryChange = (cat) => {
    searchParams.set('category', cat);
    setSearchParams(searchParams);
  };

  return (
    <div style={{ padding: `${T.spacing[128]} ${isMobile ? T.spacing[24] : T.spacing[64]}`, backgroundColor: T.colors.chalk, minHeight: '100vh' }}>

      {/* PAGE HEADER */}
      <div style={{ marginBottom: T.spacing[48] }}>
        <h1 style={{
          fontFamily: T.typography.fonts.heading,
          fontSize: T.typography.size['4xl'],
          fontWeight: T.typography.weight.regular,
          margin: `0 0 ${T.spacing[8]} 0`,
        }}>
          {currentCategory === 'All' ? 'Everything' : currentCategory}
        </h1>
        {searchQuery && (
          <p style={{ color: T.colors.mist, fontSize: T.typography.size.sm, margin: 0 }}>
            Results for "{searchQuery}"
          </p>
        )}
      </div>

      {/* FILTER / SORT BAR */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: T.spacing[64],
        paddingBottom: T.spacing[24],
        borderBottom: '1px solid #E8E5E0',
        position: 'sticky',
        top: '72px',
        backgroundColor: T.colors.chalk,
        zIndex: T.zIndex.raised,
      }}>

        {/* CATEGORY TABS with animated pill */}
        <div style={{ position: 'relative', display: 'flex', gap: isMobile ? T.spacing[16] : T.spacing[32] }}>
          {/* Animated pill */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: `${pillarLeft}px`,
            width: `${pillarWidth}px`,
            height: '1px',
            backgroundColor: T.colors.obs,
            transition: 'left 300ms cubic-bezier(0.16,1,0.3,1), width 300ms cubic-bezier(0.16,1,0.3,1)',
          }} />

          {CATEGORIES.map((cat, idx) => (
            <button
              key={cat}
              ref={el => catRefs.current[idx] = el}
              onClick={() => handleCategoryChange(cat)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: T.typography.size.xs,
                fontWeight: T.typography.weight.semibold,
                textTransform: 'uppercase',
                letterSpacing: T.typography.tracking.widest,
                fontFamily: T.typography.fonts.body,
                color: currentCategory === cat ? T.colors.obs : T.colors.mist,
                padding: '8px 0',
                transition: 'color 200ms ease',
                whiteSpace: 'nowrap',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* CONTROLS */}
        <div style={{ display: 'flex', gap: T.spacing[16], alignItems: 'center' }}>
          {/* Results count */}
          {!isMobile && (
            <span style={{ fontSize: T.typography.size.xs, color: T.colors.mist, letterSpacing: T.typography.tracking.wide }}>
              {products.length}{total > 0 ? ` of ${total}` : ''} results
            </span>
          )}

          <div style={{ width: '1px', height: '16px', backgroundColor: '#E2DFD8' }} />

          {/* Filters trigger */}
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '6px',
              fontSize: T.typography.size.xs, fontWeight: T.typography.weight.semibold,
              textTransform: 'uppercase', letterSpacing: T.typography.tracking.widest,
              fontFamily: T.typography.fonts.body,
              color: T.colors.obs,
            }}
          >
            Filters
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="4" y1="8" x2="20" y2="8" /><line x1="4" y1="16" x2="20" y2="16" />
              <circle cx="9" cy="8" r="2" fill="currentColor" stroke="none" /><circle cx="15" cy="16" r="2" fill="currentColor" stroke="none" />
            </svg>
          </button>

          <div style={{ width: '1px', height: '16px', backgroundColor: '#E2DFD8' }} />

          {/* Custom sort dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setSortOpen(o => !o)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                fontSize: T.typography.size.xs, fontWeight: T.typography.weight.semibold,
                textTransform: 'uppercase', letterSpacing: T.typography.tracking.widest,
                fontFamily: T.typography.fonts.body, color: T.colors.obs,
              }}
            >
              {currentSort}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: sortOpen ? 'rotate(180deg)' : 'none', transition: 'transform 200ms' }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {sortOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                backgroundColor: T.colors.white, boxShadow: T.shadows.overlay,
                minWidth: '200px', zIndex: T.zIndex.raised + 1,
                borderTop: `1px solid ${T.colors.obs}`,
              }}>
                {SORTS.map(s => (
                  <button
                    key={s}
                    onClick={() => { searchParams.set('sort', s); setSearchParams(searchParams); setSortOpen(false); }}
                    style={{
                      display: 'block', width: '100%', textAlign: 'left',
                      background: 'none', border: 'none', cursor: 'pointer',
                      padding: `${T.spacing[16]} ${T.spacing[24]}`,
                      fontSize: T.typography.size.xs, fontFamily: T.typography.fonts.body,
                      fontWeight: s === currentSort ? T.typography.weight.bold : T.typography.weight.regular,
                      letterSpacing: T.typography.tracking.wider,
                      color: s === currentSort ? T.colors.obs : T.colors.mist,
                      textTransform: 'uppercase',
                      borderBottom: '1px solid #F0EDE8',
                      transition: 'background 150ms ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = T.colors.chalk}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Grid/List toggle (desktop) */}
          {!isMobile && (
            <>
              <div style={{ width: '1px', height: '16px', backgroundColor: '#E2DFD8' }} />
              <div style={{ display: 'flex', gap: '6px' }}>
                {['grid','list'].map(mode => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    aria-label={`${mode} view`}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: viewMode === mode ? T.colors.obs : T.colors.mist, transition: 'color 150ms ease', padding: '2px' }}
                  >
                    {mode === 'grid' ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                        <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
                        <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: viewMode === 'list' ? '1fr' : isMobile ? '1fr 1fr' : (isDesktop ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)'),
        gap: T.spacing[32],
      }}>
        {products.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
        {loading && [0,1,2,3].map(i => (
          <div key={`sk-${i}`}>
            <Skeleton height="400px" style={{ marginBottom: T.spacing[16] }} />
            <Skeleton width="65%" style={{ marginBottom: T.spacing[8] }} />
            <Skeleton width="35%" />
          </div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {!loading && products.length === 0 && (
        <div style={{ textAlign: 'center', padding: `${T.spacing[128]} ${T.spacing[32]}` }}>
          <div style={{ marginBottom: T.spacing[32], opacity: 0.25 }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke={T.colors.obs} strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="0" /><line x1="9" y1="9" x2="15" y2="15" /><line x1="15" y1="9" x2="9" y2="15" />
            </svg>
          </div>
          <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['2xl'], fontWeight: T.typography.weight.regular, marginBottom: T.spacing[16] }}>
            No products found
          </h3>
          <p style={{ color: T.colors.mist, marginBottom: T.spacing[48], fontSize: T.typography.size.sm }}>
            Try adjusting or clearing your filters.
          </p>
          <Button onClick={() => { searchParams.delete('category'); searchParams.delete('q'); setSearchParams(searchParams); }}>
            Clear Filters
          </Button>
        </div>
      )}

      {/* INFINITE SCROLL SENTINEL */}
      <div ref={loaderRef} style={{ height: '48px', marginTop: T.spacing[32] }} />

      {/* FILTER DRAWER */}
      <Drawer isOpen={isFilterDrawerOpen} onClose={() => setIsFilterDrawerOpen(false)} title="Refine By">
        <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[48], marginTop: T.spacing[32] }}>
          <div>
            <h4 style={{ fontSize: '10px', letterSpacing: T.typography.tracking.ultra, marginBottom: T.spacing[24], fontWeight: T.typography.weight.bold, textTransform: 'uppercase', color: T.colors.mist }}>
              Price Range
            </h4>
            <DualRangeSlider min={0} max={1000} onChange={({ min, max }) => console.log(min, max)} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: T.spacing[12], color: T.colors.mist, fontSize: T.typography.size.xs }}>
              <span>$0</span><span>$1,000</span>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '10px', letterSpacing: T.typography.tracking.ultra, marginBottom: T.spacing[24], fontWeight: T.typography.weight.bold, textTransform: 'uppercase', color: T.colors.mist }}>
              Size
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {['XS','S','M','L','XL','XXL'].map(size => (
                <button
                  key={size}
                  style={{
                    border: '1px solid #E2DFD8', background: 'none',
                    padding: '12px 0', fontSize: '11px', cursor: 'pointer',
                    fontFamily: T.typography.fonts.body,
                    fontWeight: T.typography.weight.semibold,
                    letterSpacing: T.typography.tracking.wider,
                    transition: T.transitions.fast,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.colors.obs; e.currentTarget.style.backgroundColor = T.colors.chalk; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E2DFD8'; e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 'auto', paddingTop: T.spacing[32], display: 'flex', flexDirection: 'column', gap: T.spacing[12] }}>
            <Button style={{ width: '100%' }} onClick={() => setIsFilterDrawerOpen(false)}>Apply Filters</Button>
            <Button variant="ghost" style={{ width: '100%' }} onClick={() => {}}>Clear All</Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default Shop;
