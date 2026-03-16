import React from 'react';
import { Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useBreakpoints } from '../hooks/useMediaQuery';
import Input from './ui/Input';
import Button from './ui/Button';

const Footer = () => {
  const { isMobile } = useBreakpoints();

  const footerStyle = {
    backgroundColor: T.colors.obs,
    color: T.colors.white,
    padding: isMobile ? `${T.spacing[64]} ${T.spacing[32]}` : `${T.spacing[128]} ${T.spacing[64]}`,
    marginTop: 'auto',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
    gap: T.spacing[64],
    maxWidth: '1440px',
    margin: '0 auto',
  };

  const linkGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: T.spacing[16],
  };

  const linkStyle = {
    color: T.colors.mist,
    textDecoration: 'none',
    fontSize: T.typography.size.xs,
    transition: T.transitions.fast,
    ':hover': { color: T.colors.white }
  };

  return (
    <footer style={footerStyle}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', marginBottom: T.spacing[96] }}>
        <h2 style={{ 
          fontFamily: T.typography.fonts.heading, 
          fontSize: isMobile ? '3rem' : '8.6rem', 
          fontWeight: '400', 
          letterSpacing: '-0.02em',
          margin: 0,
          opacity: 0.1
        }}>
          ATELIER
        </h2>
      </div>

      <div style={gridStyle}>
        {/* SHOP */}
        <div style={linkGroupStyle}>
          <h4 style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.15em', marginBottom: T.spacing[16] }}>SHOP</h4>
          <Link to="/shop" style={linkStyle}>New Arrivals</Link>
          <Link to="/shop/women" style={linkStyle}>Women</Link>
          <Link to="/shop/men" style={linkStyle}>Men</Link>
          <Link to="/shop/accessories" style={linkStyle}>Accessories</Link>
          <Link to="/shop/objects" style={linkStyle}>Home & Objects</Link>
        </div>

        {/* COMPANY */}
        <div style={linkGroupStyle}>
          <h4 style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.15em', marginBottom: T.spacing[16] }}>COMPANY</h4>
          <Link to="/about" style={linkStyle}>Our Story</Link>
          <Link to="/sustainability" style={linkStyle}>Sustainability</Link>
          <Link to="/stores" style={linkStyle}>Stores</Link>
          <Link to="/careers" style={linkStyle}>Careers</Link>
        </div>

        {/* SUPPORT */}
        <div style={linkGroupStyle}>
          <h4 style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.15em', marginBottom: T.spacing[16] }}>SUPPORT</h4>
          <Link to="/contact" style={linkStyle}>Contact Us</Link>
          <Link to="/shipping" style={linkStyle}>Shipping & Returns</Link>
          <Link to="/faq" style={linkStyle}>FAQ</Link>
          <Link to="/size-guide" style={linkStyle}>Size Guide</Link>
        </div>

        {/* NEWSLETTER */}
        <div style={linkGroupStyle}>
          <h4 style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.15em', marginBottom: T.spacing[16] }}>JOURNAL</h4>
          <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, lineHeight: 1.6, marginBottom: T.spacing[24] }}>
            Subscribe to receive updates on new collections and exclusive previews.
          </p>
          <div style={{ position: 'relative' }}>
            <input 
              type="email" 
              placeholder="Email address"
              style={{ 
                width: '100%', 
                background: 'transparent', 
                border: 'none', 
                borderBottom: `1px solid ${T.colors.mist}`, 
                color: T.colors.white, 
                padding: `${T.spacing[12]} 0`,
                fontSize: T.typography.size.sm,
                outline: 'none'
              }} 
            />
            <button style={{ 
              position: 'absolute', 
              right: 0, 
              top: '50%', 
              transform: 'translateY(-50%)', 
              background: 'none', 
              border: 'none', 
              color: T.colors.white, 
              fontSize: '10px', 
              fontWeight: '700', 
              cursor: 'pointer',
              letterSpacing: '0.1em'
            }}>
              JOIN
            </button>
          </div>
        </div>
      </div>

      <div style={{ 
        maxWidth: '1440px', 
        margin: '96px auto 0 auto', 
        paddingTop: T.spacing[32], 
        borderTop: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        justifyContent: isMobile ? 'center' : 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: T.spacing[24]
      }}>
        <p style={{ fontSize: '10px', color: T.colors.mist, margin: 0 }}>© 2026 ATELIER ALL RIGHTS RESERVED.</p>
        <div style={{ display: 'flex', gap: T.spacing[24] }}>
          <Link to="/privacy" style={{ ...linkStyle, fontSize: '10px' }}>Privacy Policy</Link>
          <Link to="/terms" style={{ ...linkStyle, fontSize: '10px' }}>Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
