import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useBreakpoints } from '../hooks/useMediaQuery';
import { useCart } from '../context/CartContext';
import useToast from '../hooks/useToast';
import Button from '../components/ui/Button';
import Accordion from '../components/ui/Accordion';
import Modal from '../components/ui/Modal';
import Skeleton from '../components/ui/Skeleton';
import ProductCard from '../components/ProductCard';
import { productsAPI } from '../api';

const getImageUrl = (img) => {
  if (!img) return 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80';
  if (typeof img !== 'string') return 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80';
  return img;
};

const ProductPage = () => {
  const { id } = useParams();
  const { isMobile, isDesktop } = useBreakpoints();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [addState, setAddState] = useState('idle'); // idle | loading | success
  const [zoomPos, setZoomPos] = useState(null);

  useEffect(() => {
    setLoading(true);
    setActiveImage(0);
    setSelectedSize(null);
    productsAPI.get(id)
      .then(res => {
        setProduct({
          ...res.data,
          materials: res.data.materials || 'Sourced with care from responsible mills.',
          care: res.data.care || 'Hand wash cold. Lay flat to dry. Do not bleach.',
          sizes: res.data.sizes || ['XS', 'S', 'M', 'L', 'XL'],
          related: res.data.related || [],
        });
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize) { addToast('Please select a size', 'error'); return; }
    setAddState('loading');
    setTimeout(() => {
      addToCart(product, 1, selectedSize);
      addToast('Added to bag', 'success');
      setAddState('success');
      setTimeout(() => setAddState('idle'), 2200);
    }, 700);
  };

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      x: ((e.pageX - left) / width) * 100,
      y: ((e.pageY - top) / height) * 100,
      img: getImageUrl(product?.images?.[activeImage]),
    });
  };

  if (loading) return (
    <div style={{ padding: `${T.spacing[128]} ${isMobile ? T.spacing[24] : T.spacing[64]}`, maxWidth: T.maxWidth.container, margin: '0 auto' }}>
      <div style={{ display: isMobile ? 'flex' : 'grid', flexDirection: 'column', gridTemplateColumns: '1.2fr 0.8fr', gap: T.spacing[64] }}>
        <Skeleton height="600px" />
        <div>
          <Skeleton width="60%" height="40px" style={{ marginBottom: T.spacing[24] }} />
          <Skeleton width="30%" height="24px" style={{ marginBottom: T.spacing[48] }} />
          <Skeleton count={4} style={{ marginBottom: T.spacing[12] }} />
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div style={{ padding: T.spacing[128], textAlign: 'center', backgroundColor: T.colors.chalk, minHeight: '100vh' }}>
      <h2 style={{ fontFamily: T.typography.fonts.heading, marginBottom: T.spacing[24], fontWeight: T.typography.weight.regular }}>Product Not Found</h2>
      <p style={{ color: T.colors.mist, marginBottom: T.spacing[48] }}>The item you are looking for may have been moved or is no longer available.</p>
      <Button onClick={() => window.history.back()}>Go Back</Button>
    </div>
  );

  const images = product.images?.length ? product.images : [''];
  const addBtnLabel = addState === 'loading' ? '' : addState === 'success' ? 'Added ✓' : 'Add to Bag';

  return (
    <div style={{ backgroundColor: T.colors.chalk, minHeight: '100vh', paddingTop: '72px' }}>
      <div style={{ maxWidth: T.maxWidth.container, margin: '0 auto', padding: `${T.spacing[64]} ${isMobile ? T.spacing[24] : T.spacing[64]}` }}>

        {/* BREADCRUMB */}
        <nav aria-label="breadcrumb" style={{ marginBottom: T.spacing[48], opacity: 0, animation: 'fadeIn 500ms 200ms forwards' }}>
          <style>{`@keyframes fadeIn { to { opacity: 1; } }`}</style>
          <div style={{ display: 'flex', gap: T.spacing[8], alignItems: 'center', fontSize: T.typography.size.xs, color: T.colors.mist, letterSpacing: T.typography.tracking.wide }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link>
            <span>/</span>
            <Link to="/shop" style={{ textDecoration: 'none', color: 'inherit' }}>Shop</Link>
            <span>/</span>
            <span style={{ color: T.colors.obs }}>{product.name}</span>
          </div>
        </nav>

        {/* MAIN LAYOUT */}
        <div style={{
          display: isMobile ? 'flex' : 'grid',
          flexDirection: 'column',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: T.spacing[64],
        }}>

          {/* IMAGE GALLERY */}
          <div style={{ display: 'flex', gap: T.spacing[16], flexDirection: isMobile ? 'column' : 'row' }}>

            {/* THUMBNAIL STRIP (desktop) */}
            {!isMobile && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[12], width: '72px', flexShrink: 0 }}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    style={{
                      padding: 0, border: 'none', background: 'none', cursor: 'pointer',
                      outline: activeImage === i ? `1px solid ${T.colors.obs}` : '1px solid transparent',
                      outlineOffset: '2px',
                      transition: 'outline-color 150ms ease',
                    }}
                  >
                    <img
                      src={getImageUrl(img)}
                      alt=""
                      style={{ width: '72px', aspectRatio: '1', objectFit: 'cover', display: 'block', opacity: activeImage === i ? 1 : 0.6, transition: 'opacity 150ms ease' }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* MAIN IMAGE */}
            <div style={{ flex: 1, position: 'relative' }}>
              <div
                style={{ position: 'relative', aspectRatio: '3/4', backgroundColor: '#EDEAE3', cursor: isMobile ? 'default' : 'crosshair', overflow: 'hidden' }}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setZoomPos(null)}
              >
                <img
                  src={getImageUrl(images[activeImage])}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 300ms ease', display: 'block' }}
                />

                {/* ZOOM PANEL */}
                {!isMobile && zoomPos && (
                  <div style={{
                    position: 'absolute', top: 0, left: '100%', marginLeft: T.spacing[16],
                    width: '100%', height: '100%',
                    backgroundImage: `url(${zoomPos.img})`,
                    backgroundSize: '250%',
                    backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                    boxShadow: T.shadows.overlay,
                    zIndex: T.zIndex.raised,
                    pointerEvents: 'none',
                  }} />
                )}

                {/* Stock badge */}
                {product.stock < 5 && product.stock > 0 && (
                  <div style={{ position: 'absolute', bottom: T.spacing[16], left: T.spacing[16] }}>
                    <span style={{
                      backgroundColor: T.colors.ember,
                      color: T.colors.white,
                      fontSize: '10px',
                      padding: '4px 10px',
                      fontWeight: T.typography.weight.bold,
                      letterSpacing: T.typography.tracking.wider,
                      textTransform: 'uppercase',
                    }}>
                      Only {product.stock} left
                    </span>
                  </div>
                )}
              </div>

              {/* DOT INDICATORS (mobile) */}
              {isMobile && images.length > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: T.spacing[8], marginTop: T.spacing[16] }}>
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
                      }}
                    >
                      <span style={{
                        display: 'block', width: '6px', height: '6px', borderRadius: '50%',
                        backgroundColor: activeImage === i ? T.colors.obs : T.colors.mist,
                        transition: 'background-color 150ms ease',
                      }} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* INFO PANEL */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>

            {/* TITLE + PRICE */}
            <div style={{ paddingBottom: T.spacing[32], marginBottom: T.spacing[32], borderBottom: '1px solid #E8E5E0' }}>
              <h1 style={{
                fontFamily: T.typography.fonts.heading,
                fontSize: T.typography.size['3xl'],
                fontWeight: T.typography.weight.regular,
                margin: `0 0 ${T.spacing[12]} 0`,
                lineHeight: T.typography.lineHeight.snug,
              }}>
                {product.name}
              </h1>
              <p style={{
                fontSize: T.typography.size.xl,
                margin: 0,
                fontFamily: T.typography.fonts.heading,
                fontStyle: 'italic',
                fontVariantNumeric: 'tabular-nums',
              }}>
                ${product.price?.toFixed(2)}
              </p>
            </div>

            {/* SIZE SELECTOR */}
            <div style={{ marginBottom: T.spacing[32] }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: T.spacing[16] }}>
                <span style={{ fontSize: T.typography.size.xs, fontWeight: T.typography.weight.bold, letterSpacing: T.typography.tracking.widest, textTransform: 'uppercase' }}>
                  Select Size
                </span>
                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: T.typography.size.xs, textDecoration: 'underline', color: T.colors.mist, fontFamily: T.typography.fonts.body, textUnderlineOffset: '3px' }}
                >
                  Size Guide
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                {product.sizes?.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      padding: `${T.spacing[16]} 0`,
                      border: selectedSize === size ? `1px solid ${T.colors.obs}` : '1px solid #E2DFD8',
                      backgroundColor: selectedSize === size ? T.colors.obs : 'transparent',
                      color: selectedSize === size ? T.colors.white : T.colors.obs,
                      cursor: 'pointer',
                      fontSize: T.typography.size.xs,
                      fontWeight: T.typography.weight.semibold,
                      fontFamily: T.typography.fonts.body,
                      letterSpacing: T.typography.tracking.wider,
                      transition: 'all 150ms ease',
                    }}
                    onMouseEnter={(e) => { if (selectedSize !== size) { e.currentTarget.style.borderColor = T.colors.obs; } }}
                    onMouseLeave={(e) => { if (selectedSize !== size) { e.currentTarget.style.borderColor = '#E2DFD8'; } }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* ADD TO CART */}
            <Button
              variant="primary"
              size="lg"
              onClick={handleAddToCart}
              loading={addState === 'loading'}
              disabled={addState === 'loading'}
              style={{
                width: '100%',
                marginBottom: T.spacing[32],
                backgroundColor: addState === 'success' ? T.colors.success : T.colors.obs,
                borderColor: addState === 'success' ? T.colors.success : T.colors.obs,
                transition: 'background-color 300ms ease, border-color 300ms ease',
              }}
            >
              {addBtnLabel}
            </Button>

            {/* ACCORDIONS */}
            <div style={{ borderTop: '1px solid #E8E5E0' }}>
              <Accordion title="Description" defaultOpen>
                <p style={{ margin: 0 }}>{product.description || 'Expertly crafted with meticulous attention to detail. A timeless addition to any wardrobe.'}</p>
              </Accordion>
              <Accordion title="Materials & Care">
                <p style={{ margin: 0 }}><strong style={{ color: T.colors.obs, fontWeight: T.typography.weight.semibold }}>Materials:</strong> {product.materials}</p>
                <p style={{ margin: `${T.spacing[8]} 0 0` }}><strong style={{ color: T.colors.obs, fontWeight: T.typography.weight.semibold }}>Care:</strong> {product.care}</p>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <p style={{ margin: 0 }}>Complimentary express shipping on all orders over $500. Free returns within 30 days of purchase. All orders are thoughtfully packaged.</p>
              </Accordion>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {product.related?.length > 0 && (
          <div style={{ marginTop: T.spacing[128], borderTop: '1px solid #E8E5E0', paddingTop: T.spacing[64] }}>
            <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['2xl'], marginBottom: T.spacing[48], fontWeight: T.typography.weight.regular }}>
              Style It With
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: T.spacing[32] }}>
              {product.related.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      {/* STICKY MOBILE BAR */}
      {isMobile && (
        <div style={{
          position: 'fixed', bottom: 0, left: 0, width: '100%',
          backgroundColor: T.colors.white,
          padding: `${T.spacing[16]} ${T.spacing[24]}`,
          boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          zIndex: T.zIndex.sticky,
          boxSizing: 'border-box',
        }}>
          <div>
            <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, margin: '0 0 2px' }}>{product.name}</p>
            <p style={{ fontSize: T.typography.size.md, fontWeight: T.typography.weight.semibold, margin: 0, fontVariantNumeric: 'tabular-nums' }}>
              ${product.price?.toFixed(2)}
            </p>
          </div>
          <Button
            variant="primary"
            onClick={handleAddToCart}
            loading={addState === 'loading'}
            style={{
              padding: '14px 28px',
              backgroundColor: addState === 'success' ? T.colors.success : T.colors.obs,
            }}
          >
            {addState === 'success' ? 'Added ✓' : 'Add +'}
          </Button>
        </div>
      )}

      {/* SIZE GUIDE MODAL */}
      <Modal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} title="Size Guide">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: T.typography.fonts.body, fontSize: T.typography.size.sm }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${T.colors.obs}` }}>
              {['Size', 'Bust', 'Waist', 'Hips'].map(h => (
                <th key={h} style={{ padding: T.spacing[12], textAlign: 'left', fontSize: T.typography.size.xs, fontWeight: T.typography.weight.bold, letterSpacing: T.typography.tracking.wider, textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[['XS','32"','24"','34"'],['S','34"','26"','36"'],['M','36"','28"','38"'],['L','38"','30"','40"'],['XL','40"','32"','42"']].map(([size, ...measurements]) => (
              <tr key={size} style={{ borderBottom: '1px solid #F0EDE8' }}>
                <td style={{ padding: T.spacing[12], fontWeight: T.typography.weight.bold }}>{size}</td>
                {measurements.map((m, i) => <td key={i} style={{ padding: T.spacing[12], color: T.colors.mist }}>{m}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>
    </div>
  );
};

export default ProductPage;
