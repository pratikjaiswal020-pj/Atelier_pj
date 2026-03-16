import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useBreakpoints } from '../hooks/useMediaQuery';
import { useCart } from '../context/CartContext';
import useToast from '../hooks/useToast';
import Button from '../components/ui/Button';
import Accordion from '../components/ui/Accordion';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import Skeleton from '../components/ui/Skeleton';
import ProductCard from '../components/ProductCard';

import { productsAPI } from '../api';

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
  const [addingToCart, setAddingToCart] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });

  const getImageUrl = (img) => {
    if (!img) return 'https://via.placeholder.com/600x800';
    if (typeof img !== 'string') return 'https://via.placeholder.com/600x800';
    if (img.startsWith('http')) return img;
    return `https://qcjxlahbckmnjkfemdma.supabase.co/storage/v1/object/public/products/${img}`;
  };

  useEffect(() => {
    setLoading(true);
    productsAPI.get(id)
      .then(res => {
        setProduct({
          ...res.data,
          materials: res.data.materials || 'Sourced with care',
          care: res.data.care || 'Hand wash cold',
          sizes: res.data.sizes || ['XS', 'S', 'M', 'L', 'XL'],
          related: res.data.related || []
        });
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching product:', err);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      addToast('Please select a size', 'error');
      return;
    }
    setAddingToCart(true);
    setTimeout(() => {
      addToCart(product, 1, selectedSize);
      setAddingToCart(false);
      setAddSuccess(true);
      addToast('Added to bag', 'success');
      setTimeout(() => setAddSuccess(false), 2000);
    }, 600);
  };

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    const zoomImg = getImageUrl(product.images?.[activeImage]);
    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${zoomImg})`,
      backgroundSize: '200%'
    });
  };

  if (loading) return (
    <div style={{ padding: T.spacing[128], maxWidth: '1440px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: T.spacing[64] }}>
      <Skeleton height="600px" />
      <div>
        <Skeleton width="60%" height="40px" style={{ marginBottom: T.spacing[24] }} />
        <Skeleton width="30%" height="24px" style={{ marginBottom: T.spacing[48] }} />
        <Skeleton count={3} style={{ marginBottom: T.spacing[12] }} />
      </div>
    </div>
  );

  if (!product) return (
    <div style={{ padding: T.spacing[128], textAlign: 'center', backgroundColor: T.colors.chalk, minHeight: '100vh' }}>
      <h2 style={{ fontFamily: T.typography.fonts.heading, marginBottom: T.spacing[24] }}>Product Not Found</h2>
      <p style={{ color: T.colors.mist, marginBottom: T.spacing[48] }}>The item you are looking for might have been moved or sold out.</p>
      <Button onClick={() => window.history.back()}>Go Back</Button>
    </div>
  );

  return (
    <div style={{ backgroundColor: T.colors.chalk, minHeight: '100vh', padding: isMobile ? `120px ${T.spacing[32]}` : `${T.spacing[128]} ${T.spacing[64]}` }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', display: isMobile ? 'flex' : 'grid', flexDirection: 'column', gridTemplateColumns: '1.2fr 0.8fr', gap: T.spacing[64] }}>
        
        {/* IMAGE GALLERY */}
        <div style={{ display: 'flex', gap: T.spacing[24], flexDirection: isMobile ? 'column' : 'row' }}>
          {!isMobile && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[16], width: '80px' }}>
              {product.images?.map((img, i) => (
                <div 
                  key={i} 
                  onClick={() => setActiveImage(i)}
                  style={{ 
                    cursor: 'pointer', 
                    border: activeImage === i ? `1px solid ${T.colors.obs}` : '1px solid transparent',
                    padding: '2px',
                    transition: T.transitions.fast
                  }}
                >
                  <img src={getImageUrl(img)} alt="" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          )}
          
          <div 
            style={{ 
              position: 'relative', 
              flex: 1, 
              aspectRatio: '3/4', 
              backgroundColor: '#F9F9F9',
              cursor: isMobile ? 'default' : 'crosshair' 
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoomStyle({ display: 'none' })}
          >
            <img 
              src={getImageUrl(product.images?.[activeImage])} 
              alt={product.name} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 300ms ease' }} 
            />
            {!isMobile && (
              <div 
                style={{ 
                  position: 'absolute',
                  top: 0,
                  left: '100%',
                  width: '100%',
                  height: '100%',
                  zIndex: 10,
                  marginLeft: T.spacing[24],
                  boxShadow: T.shadows.overlay,
                  backgroundColor: T.colors.white,
                  ...zoomStyle
                }}
              />
            )}
          </div>

          {isMobile && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: T.spacing[8], marginTop: T.spacing[16] }}>
              {product.images?.map((_, i) => (
                <div key={i} style={{ 
                  width: '6px', 
                  height: '6px', 
                  borderRadius: '50%', 
                  backgroundColor: activeImage === i ? T.colors.obs : T.colors.mist 
                }} />
              ))}
            </div>
          )}
        </div>

        {/* INFO SECTION */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ borderBottom: '1px solid #EEE', paddingBottom: T.spacing[32], marginBottom: T.spacing[32] }}>
            <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], marginBottom: T.spacing[8], fontWeight: '400' }}>{product.name}</h1>
            <p style={{ fontSize: T.typography.size.xl, color: T.colors.obs }}>${product.price?.toFixed(2)}</p>
          </div>

          <div style={{ marginBottom: T.spacing[48] }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: T.spacing[16] }}>
              <span style={{ fontSize: T.typography.size.xs, fontWeight: '600', letterSpacing: '0.1em' }}>SELECT SIZE</span>
              <button 
                onClick={() => setIsSizeGuideOpen(true)}
                style={{ background: 'none', border: 'none', textDecoration: 'underline', fontSize: T.typography.size.xs, cursor: 'pointer', color: T.colors.mist }}
              >
                Size Guide
              </button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: T.spacing[8] }}>
              {product.sizes?.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: `${T.spacing[16]} 0`,
                    border: '1px solid #EEE',
                    backgroundColor: selectedSize === size ? T.colors.obs : 'transparent',
                    color: selectedSize === size ? T.colors.white : T.colors.obs,
                    cursor: 'pointer',
                    fontSize: T.typography.size.xs,
                    fontWeight: '600',
                    transition: T.transitions.fast
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <Button 
            variant="primary" 
            size="lg" 
            onClick={handleAddToCart}
            disabled={addingToCart}
            style={{ marginBottom: T.spacing[48], width: '100%' }}
          >
            {addingToCart ? <span className="spinner" /> : (addSuccess ? 'ADDED!' : 'ADD TO BAG')}
          </Button>

          {product.stock < 5 && (
            <p style={{ color: T.colors.ember, fontSize: T.typography.size.xs, fontWeight: '600', letterSpacing: '0.1em', marginBottom: T.spacing[32] }}>
              ONLY {product.stock} LEFT IN STOCK
            </p>
          )}

          <div style={{ borderTop: '1px solid #EEE' }}>
            <Accordion title="Description" defaultOpen>
              <p>{product.description}</p>
            </Accordion>
            <Accordion title="Materials & Care">
              <p><strong>Materials:</strong> {product.materials}</p>
              <p style={{ marginTop: T.spacing[8] }}><strong>Care:</strong> {product.care}</p>
            </Accordion>
            <Accordion title="Shipping & Returns">
              <p>Complimentary express shipping on all orders over $500. Free returns within 30 days of purchase.</p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div style={{ maxWidth: '1440px', margin: `${T.spacing[128]} auto 0 auto`, borderTop: '1px solid #EEE', paddingTop: T.spacing[64] }}>
        <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['2xl'], marginBottom: T.spacing[48], fontWeight: '400' }}>Style It With</h3>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)', gap: T.spacing[32] }}>
          {product.related?.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </div>

      {/* STICKY MOBILE BAR */}
      {isMobile && (
        <div style={{ 
          position: 'fixed', 
          bottom: 0, 
          left: 0, 
          width: '100%', 
          backgroundColor: T.colors.white, 
          padding: T.spacing[24], 
          boxShadow: '0 -4px 10px rgba(0,0,0,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: T.zIndex.sticky
        }}>
          <div>
            <p style={{ fontSize: '12px', color: T.colors.mist, margin: 0 }}>{product.name}</p>
            <p style={{ fontSize: '16px', fontWeight: '600', margin: 0 }}>${product.price?.toFixed(2)}</p>
          </div>
          <Button variant="primary" onClick={handleAddToCart} style={{ padding: '12px 24px' }}>Add +</Button>
        </div>
      )}

      {/* SIZE GUIDE MODAL */}
      <Modal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} title="SIZE GUIDE">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: T.typography.fonts.body, fontSize: T.typography.size.sm }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${T.colors.obs}` }}>
              <th style={{ padding: T.spacing[12], textAlign: 'left' }}>SIZE</th>
              <th style={{ padding: T.spacing[12], textAlign: 'left' }}>BUST</th>
              <th style={{ padding: T.spacing[12], textAlign: 'left' }}>WAIST</th>
            </tr>
          </thead>
          <tbody>
            {['XS', 'S', 'M', 'L', 'XL'].map((s, i) => (
              <tr key={s} style={{ borderBottom: '1px solid #EEE' }}>
                <td style={{ padding: T.spacing[12], fontWeight: '600' }}>{s}</td>
                <td style={{ padding: T.spacing[12] }}>{32 + i*2}"</td>
                <td style={{ padding: T.spacing[12] }}>{24 + i*2}"</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>

      <style>
        {`
          .spinner {
            width: 20px;
            height: 20px;
            border: 2px solid rgba(255,255,255,0.3);
            border-top-color: #FFF;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default ProductPage;
