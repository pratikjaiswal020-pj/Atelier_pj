import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useCart } from '../context/CartContext';
import useToast from '../hooks/useToast';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const getImageUrl = (img) => {
    if (!img) return 'https://via.placeholder.com/600x800';
    if (typeof img !== 'string') return 'https://via.placeholder.com/600x800';
    if (img.startsWith('http')) return img;
    return `https://qcjxlahbckmnjkfemdma.supabase.co/storage/v1/object/public/products/${img}`;
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes?.[0] || 'M';
    addToCart(product, 1, defaultSize);
    addToast('Added to bag', 'success');
  };

  const name = product.name || product.title;
  const mainImage = getImageUrl(product.images?.[0]);

  return (
    <Link 
      to={`/product/${product._id}`}
      style={{ 
        textDecoration: 'none', 
        color: T.colors.obs,
        display: 'flex',
        flexDirection: 'column',
        gap: T.spacing[16],
        transition: T.transitions.base,
        position: 'relative'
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
        backgroundColor: '#F9F9F9'
      }}>
        <img 
          src={mainImage} 
          alt={name} 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
            transform: isHovered ? 'scale(1.08)' : 'scale(1)'
          }} 
        />
        
        {/* QUICK ADD OVERLAY */}
        <div style={{ 
          position: 'absolute', 
          bottom: 0, 
          left: 0, 
          width: '100%', 
          padding: T.spacing[16],
          transform: isHovered ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
          display: 'flex',
          justifyContent: 'center'
        }}>
          <button 
            onClick={handleQuickAdd}
            style={{ 
              backgroundColor: T.colors.white, 
              color: T.colors.obs, 
              border: 'none', 
              padding: `${T.spacing[12]} ${T.spacing[24]}`,
              fontSize: '11px',
              fontWeight: '700',
              letterSpacing: '0.1em',
              cursor: 'pointer',
              boxShadow: T.shadows.low,
              textTransform: 'uppercase'
            }}
          >
            Quick Add +
          </button>
        </div>
      </div>

      {/* TEXT INFO */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <p style={{ 
          fontSize: '11px', 
          fontWeight: '700', 
          letterSpacing: '0.15em', 
          textTransform: 'uppercase', 
          margin: 0,
          opacity: 0.6
        }}>
          Atelier Collection
        </p>
        <h3 style={{ 
          fontSize: T.typography.size.sm, 
          margin: 0, 
          fontWeight: '400',
          fontFamily: T.typography.fonts.body
        }}>
          {name}
        </h3>
        <p style={{ 
          fontSize: T.typography.size.sm, 
          margin: 0, 
          fontFamily: T.typography.fonts.heading,
          fontStyle: 'italic'
        }}>
          ${product.price?.toFixed(2) || '0.00'}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
