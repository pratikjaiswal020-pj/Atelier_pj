import React, { useState, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useCart } from '../context/CartContext';
import useToast from '../hooks/useToast';
import Badge from './ui/Badge';

const getImageUrl = (img) => {
  if (!img) return 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80';
  if (typeof img !== 'string') return 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80';
  return img;
};

const ProductCard = memo(({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistBounce, setWishlistBounce] = useState(false);
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleQuickAdd = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes?.[0] || 'M';
    addToCart(product, 1, defaultSize);
    addToast('Added to bag', 'success');
  }, [product, addToCart, addToast]);

  const handleWishlist = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(prev => !prev);
    setWishlistBounce(true);
    setTimeout(() => setWishlistBounce(false), 500);
  }, []);

  const name = product.name || product.title;
  const mainImage = getImageUrl(product.images?.[0]);
  const hoverImage = getImageUrl(product.images?.[1] || product.images?.[0]);
  const isSoldOut = product.stock === 0;
  const isNew = product.isNew || product.badge === 'new';
  const isLimited = product.isLimited || product.badge === 'limited';

  return (
    <>
      <style>{`
        @keyframes wishlistBounce {
          0%  { transform: scale(1); }
          40% { transform: scale(1.4); }
          60% { transform: scale(0.85); }
          80% { transform: scale(1.1); }
          100%{ transform: scale(1); }
        }
      `}</style>
      <Link
        to={`/product/${product._id}`}
        style={{
          textDecoration: 'none',
          color: T.colors.obs,
          display: 'flex',
          flexDirection: 'column',
          gap: T.spacing[16],
          position: 'relative',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* IMAGE CONTAINER */}
        <div style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '3/4',
          overflow: 'hidden',
          backgroundColor: '#EDEAE3',
          boxShadow: isHovered ? T.shadows.hover : T.shadows.subtle,
          transition: `box-shadow ${T.transitions.slow}`,
        }}>
          {/* PRIMARY IMAGE */}
          <img
            src={mainImage}
            alt={name}
            loading="lazy"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: isHovered ? 'scale(1.04)' : 'scale(1)',
              transition: `transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 600ms ease`,
              opacity: (isHovered && hoverImage !== mainImage) ? 0 : 1,
            }}
          />
          {/* SECONDARY IMAGE */}
          {hoverImage !== mainImage && (
            <img
              src={hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 600ms ease',
              }}
            />
          )}

          {/* SOLD OUT OVERLAY */}
          {isSoldOut && (
            <div style={{
              position: 'absolute', inset: 0,
              backgroundColor: 'rgba(245, 242, 237, 0.55)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{
                fontSize: T.typography.size.xs,
                fontWeight: T.typography.weight.bold,
                letterSpacing: T.typography.tracking.widest,
                textTransform: 'uppercase',
                color: T.colors.mist,
                border: `1px solid ${T.colors.mist}`,
                padding: '6px 16px',
              }}>Sold Out</span>
            </div>
          )}

          {/* BADGES */}
          <div style={{ position: 'absolute', top: T.spacing[12], left: T.spacing[12], display: 'flex', gap: T.spacing[8] }}>
            {isNew && <Badge variant="new" />}
            {isLimited && <Badge variant="limited" />}
          </div>

          {/* WISHLIST BUTTON */}
          <button
            onClick={handleWishlist}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            style={{
              position: 'absolute', top: T.spacing[12], right: T.spacing[12],
              background: 'rgba(255,255,255,0.9)',
              border: 'none', cursor: 'pointer',
              width: '32px', height: '32px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: isWishlisted ? T.colors.ember : T.colors.mist,
              animation: wishlistBounce ? 'wishlistBounce 500ms cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none',
              transition: 'color 200ms ease, background 200ms ease',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          {/* QUICK ADD */}
          {!isSoldOut && (
            <div style={{
              position: 'absolute', bottom: 0, left: 0, width: '100%',
              transform: isHovered ? 'translateY(0)' : 'translateY(100%)',
              transition: `transform 200ms cubic-bezier(0.16, 1, 0.3, 1)`,
            }}>
              <button
                onClick={handleQuickAdd}
                style={{
                  width: '100%',
                  backgroundColor: T.colors.obs,
                  color: T.colors.white,
                  border: 'none',
                  padding: `${T.spacing[16]} 0`,
                  fontSize: T.typography.size.xs,
                  fontWeight: T.typography.weight.bold,
                  letterSpacing: T.typography.tracking.widest,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  fontFamily: T.typography.fonts.body,
                  transition: 'background-color 150ms ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#222'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = T.colors.obs}
              >
                Quick Add +
              </button>
            </div>
          )}
        </div>

        {/* TEXT INFO */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <p style={{
              fontSize: '10px',
              fontWeight: T.typography.weight.bold,
              letterSpacing: T.typography.tracking.ultra,
              textTransform: 'uppercase',
              margin: 0,
              color: T.colors.mist,
            }}>
              Atelier
            </p>
            <h3 style={{
              fontSize: T.typography.size.sm,
              margin: 0,
              fontWeight: T.typography.weight.regular,
              fontFamily: T.typography.fonts.body,
              color: T.colors.obs,
            }}>
              {name}
            </h3>
            <p style={{
              fontSize: T.typography.size.sm,
              margin: 0,
              fontFamily: T.typography.fonts.heading,
              fontStyle: 'italic',
              color: isSoldOut ? T.colors.mist : T.colors.obs,
              fontVariantNumeric: 'tabular-nums',
            }}>
              {isSoldOut ? '—' : `$${product.price?.toFixed(2) || '0.00'}`}
            </p>
          </div>
        </div>
      </Link>
    </>
  );
});

ProductCard.displayName = 'ProductCard';
export default ProductCard;
