import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import useScrollPosition from '../hooks/useScrollPosition';
import { useBreakpoints } from '../hooks/useMediaQuery';
import Drawer from './ui/Drawer';
import Input from './ui/Input';

const Navbar = () => {
  const scrollY = useScrollPosition();
  const { isMobile } = useBreakpoints();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { cartCount } = useCart();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [prevCartCount, setPrevCartCount] = useState(cartCount);
  const [shouldPulse, setShouldPulse] = useState(false);

  useEffect(() => {
    if (cartCount > prevCartCount) {
      setShouldPulse(true);
      const timer = setTimeout(() => setShouldPulse(false), 1000);
      return () => clearTimeout(timer);
    }
    setPrevCartCount(cartCount);
  }, [cartCount, prevCartCount]);

  const isScrolled = scrollY > 50;
  const isHome = location.pathname === '/';

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: isMobile ? `0 ${T.spacing[16]}` : `0 ${T.spacing[64]}`,
    zIndex: T.zIndex.sticky,
    transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
    backgroundColor: isScrolled ? 'rgba(245, 242, 237, 0.8)' : (isHome ? 'transparent' : T.colors.chalk),
    backdropFilter: isScrolled ? 'blur(10px)' : 'none',
    borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
    color: (isHome && !isScrolled) ? T.colors.white : T.colors.obs,
  };

  const logoStyle = {
    fontFamily: T.typography.fonts.heading,
    fontSize: '24px',
    letterSpacing: '0.2em',
    textDecoration: 'none',
    color: 'inherit',
    fontWeight: '700',
    textTransform: 'uppercase',
  };

  const linkContainerStyle = {
    display: 'flex',
    gap: T.spacing[32],
    alignItems: 'center',
  };

  const navLinkStyle = (path) => ({
    textDecoration: 'none',
    color: 'inherit',
    fontSize: T.typography.size.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.15em',
    position: 'relative',
    padding: '8px 0',
  });

  const activeIndicatorStyle = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '1px',
    backgroundColor: 'currentColor',
    transformOrigin: 'left',
    animation: 'slideIn 300ms ease forwards',
  };

  const iconButtonStyle = {
    background: 'none',
    border: 'none',
    color: 'inherit',
    cursor: 'pointer',
    padding: T.spacing[8],
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
  };

  const cartBadgeStyle = {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: T.colors.ember,
    color: T.colors.white,
    fontSize: '10px',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    animation: shouldPulse ? 'pulse 500ms ease' : 'none',
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchExpanded(false);
    }
  };

  return (
    <>
      <nav style={navStyle}>
        <style>
          {`
            @keyframes slideIn {
              from { transform: scaleX(0); }
              to { transform: scaleX(1); }
            }
            @keyframes pulse {
              0% { transform: scale(1); }
              50% { transform: scale(1.4); }
              100% { transform: scale(1); }
            }
          `}
        </style>

        {/* LOGO */}
        <Link to="/" style={logoStyle}>Atelier</Link>

        {/* DESKTOP NAV */}
        {!isMobile && (
          <div style={linkContainerStyle}>
            <div 
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
              style={{ position: 'relative' }}
            >
              <Link to="/shop" style={navLinkStyle('/shop')}>
                Shop
                {location.pathname.startsWith('/shop') && <div style={activeIndicatorStyle} />}
              </Link>
              
              {/* MEGA MENU */}
              {isMegaMenuOpen && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: '-100px',
                  width: '600px',
                  backgroundColor: T.colors.white,
                  boxShadow: T.shadows.overlay,
                  padding: T.spacing[48],
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: T.spacing[32],
                  zIndex: T.zIndex.modal,
                  color: T.colors.obs,
                  marginTop: '20px',
                }}>
                  <div>
                    <h4 style={{ marginBottom: T.spacing[16], fontSize: T.typography.size.xs, letterSpacing: '0.1em' }}>CATEGORIES</h4>
                    <Link to="/shop/apparel" style={{ display: 'block', marginBottom: T.spacing[12], textDecoration: 'none', color: T.colors.mist, fontSize: T.typography.size.sm }}>Apparel</Link>
                    <Link to="/shop/accessories" style={{ display: 'block', marginBottom: T.spacing[12], textDecoration: 'none', color: T.colors.mist, fontSize: T.typography.size.sm }}>Accessories</Link>
                    <Link to="/shop/lifestyle" style={{ display: 'block', marginBottom: T.spacing[12], textDecoration: 'none', color: T.colors.mist, fontSize: T.typography.size.sm }}>Lifestyle</Link>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <div style={{ width: '100%', height: '200px', backgroundColor: T.colors.chalk, overflow: 'hidden' }}>
                      <img 
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80" 
                        alt="Editorial" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Link to="/about" style={navLinkStyle('/about')}>
              Editorial
              {location.pathname === '/about' && <div style={activeIndicatorStyle} />}
            </Link>
          </div>
        )}

        {/* ICONS */}
        <div style={{ display: 'flex', gap: T.spacing[16], alignItems: 'center' }}>
          {/* SEARCH */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {isSearchExpanded ? (
              <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center' }}>
                <input 
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH..."
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid currentColor',
                    outline: 'none',
                    color: 'inherit',
                    fontFamily: T.typography.fonts.body,
                    fontSize: T.typography.size.xs,
                    padding: '4px 0',
                    width: '150px',
                  }}
                  onBlur={() => !searchQuery && setIsSearchExpanded(false)}
                />
              </form>
            ) : (
              <button onClick={() => setIsSearchExpanded(true)} style={iconButtonStyle}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            )}
          </div>

          {!isMobile && (
            <Link to={user ? "/account" : "/login"} style={iconButtonStyle}>
              {user ? (
                <div style={{ 
                  width: '24px', 
                  height: '24px', 
                  borderRadius: '50%', 
                  border: `1px solid currentColor`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}>
                  {user.email[0].toUpperCase()}
                </div>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
              )}
            </Link>
          )}

          <Link to="/cart" style={iconButtonStyle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && <span style={cartBadgeStyle}>{cartCount}</span>}
          </Link>

          {isMobile && (
            <button onClick={() => setIsMobileMenuOpen(true)} style={iconButtonStyle}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          )}
        </div>
      </nav>

      {/* MOBILE MENU */}
      <Drawer 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        side="left"
        title="MENU"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[32], marginTop: T.spacing[32] }}>
          <Link 
            to="/shop" 
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ ...navLinkStyle(), fontSize: T.typography.size.xl, opacity: 0, animation: 'slideRight 400ms 100ms forwards' }}
          >
            Shop All
          </Link>
          <Link 
            to="/shop/apparel" 
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ ...navLinkStyle(), fontSize: T.typography.size.xl, opacity: 0, animation: 'slideRight 400ms 200ms forwards' }}
          >
            Apparel
          </Link>
          <Link 
            to="/shop/accessories" 
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ ...navLinkStyle(), fontSize: T.typography.size.xl, opacity: 0, animation: 'slideRight 400ms 300ms forwards' }}
          >
            Accessories
          </Link>
          <Link 
            to={user ? "/account" : "/login"} 
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ ...navLinkStyle(), fontSize: T.typography.size.xl, opacity: 0, animation: 'slideRight 400ms 400ms forwards', borderTop: '1px solid #E0E0E0', paddingTop: T.spacing[32] }}
          >
            {user ? "Your Account" : "Sign In"}
          </Link>
        </div>
        <style>
          {`
            @keyframes slideRight {
              from { transform: translateX(-20px); opacity: 0; }
              to { transform: translateX(0); opacity: 1; }
            }
          `}
        </style>
      </Drawer>
    </>
  );
};

export default Navbar;
