import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import useScrollPosition from '../hooks/useScrollPosition';
import { useBreakpoints } from '../hooks/useMediaQuery';
import Drawer from './ui/Drawer';

const MEGA_CATEGORIES = [
  { label: 'Apparel', path: '/shop/apparel', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=400&q=80' },
  { label: 'Accessories', path: '/shop/accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80' },
  { label: 'Lifestyle', path: '/shop/lifestyle', image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80' },
];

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
  const [megaHoverImage, setMegaHoverImage] = useState(MEGA_CATEGORIES[0].image);

  useEffect(() => {
    if (cartCount > prevCartCount) {
      setShouldPulse(true);
      const t = setTimeout(() => setShouldPulse(false), 700);
      return () => clearTimeout(t);
    }
    setPrevCartCount(cartCount);
  }, [cartCount, prevCartCount]);

  // Close mobile menu on route change
  useEffect(() => { setIsMobileMenuOpen(false); }, [location.pathname]);

  const isScrolled = scrollY > 60;
  const isHome = location.pathname === '/';
  const isDark = isHome && !isScrolled; // White text over hero

  const handleSearchSubmit = useCallback((e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchExpanded(false);
      setSearchQuery('');
    }
  }, [searchQuery, navigate]);

  const navLinkBase = {
    textDecoration: 'none',
    color: 'inherit',
    fontSize: T.typography.size.xs,
    fontWeight: T.typography.weight.semibold,
    textTransform: 'uppercase',
    letterSpacing: T.typography.tracking.widest,
    fontFamily: T.typography.fonts.body,
    position: 'relative',
    padding: '8px 0',
    whiteSpace: 'nowrap',
  };

  const iconBtn = {
    background: 'none',
    border: 'none',
    color: 'inherit',
    cursor: 'pointer',
    padding: T.spacing[8],
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    transition: T.transitions.fast,
    textDecoration: 'none',
  };

  return (
    <>
      <style>{`
        @keyframes slideIn300 { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes cartPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.5); } }
        @keyframes megaFadeIn { from { opacity:0; transform: translateY(-6px); } to { opacity:1; transform: translateY(0); } }
        @keyframes mobileLink { from { opacity:0; transform: translateX(-24px); } to { opacity:1; transform: translateX(0); } }
      `}</style>

      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: isMobile ? `0 ${T.spacing[24]}` : `0 ${T.spacing[64]}`,
        zIndex: T.zIndex.sticky,
        transition: 'background-color 400ms ease, backdrop-filter 400ms ease, border-color 400ms ease, color 300ms ease',
        backgroundColor: isScrolled ? T.colors.frostedBg : (isHome ? 'transparent' : T.colors.chalk),
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
        color: isDark ? T.colors.white : T.colors.obs,
        boxSizing: 'border-box',
      }}>

        {/* LOGO */}
        <Link to="/" style={{
          fontFamily: T.typography.fonts.heading,
          fontSize: '22px',
          letterSpacing: '0.25em',
          textDecoration: 'none',
          color: 'inherit',
          fontWeight: T.typography.weight.bold,
          textTransform: 'uppercase',
          flexShrink: 0,
        }}>
          Atelier
        </Link>

        {/* DESKTOP NAV */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: T.spacing[48], alignItems: 'center' }}>

            {/* SHOP with Mega Menu */}
            <div
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
              style={{ position: 'relative' }}
            >
              <Link to="/shop" style={navLinkBase}>
                Shop
                <span style={{
                  display: 'block',
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: location.pathname.startsWith('/shop') ? '100%' : '0',
                  height: '1px',
                  backgroundColor: 'currentColor',
                  transition: 'width 300ms ease',
                  transformOrigin: 'left',
                }} />
              </Link>

              {/* MEGA MENU */}
              {isMegaMenuOpen && (
                <div style={{
                  position: 'absolute',
                  top: 'calc(100% + 20px)',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '620px',
                  backgroundColor: T.colors.white,
                  boxShadow: T.shadows.modal,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  zIndex: T.zIndex.modal,
                  color: T.colors.obs,
                  animation: 'megaFadeIn 200ms ease forwards',
                  borderTop: `2px solid ${T.colors.obs}`,
                }}>
                  {/* CATEGORIES */}
                  <div style={{ padding: T.spacing[32], borderRight: '1px solid #EDEAE3', gridColumn: 'span 1' }}>
                    <p style={{ fontSize: '10px', letterSpacing: T.typography.tracking.ultra, fontWeight: T.typography.weight.bold, color: T.colors.mist, marginBottom: T.spacing[24], textTransform: 'uppercase' }}>
                      Categories
                    </p>
                    <Link to="/shop" onClick={() => setIsMegaMenuOpen(false)} style={{ ...navLinkBase, display: 'block', marginBottom: T.spacing[16], fontSize: T.typography.size.sm, fontWeight: T.typography.weight.semibold, letterSpacing: T.typography.tracking.wider, color: T.colors.obs }}>
                      All Items
                    </Link>
                    {MEGA_CATEGORIES.map(cat => (
                      <Link
                        key={cat.label}
                        to={cat.path}
                        onClick={() => { setIsMegaMenuOpen(false); setMegaHoverImage(cat.image); }}
                        onMouseEnter={() => setMegaHoverImage(cat.image)}
                        style={{
                          ...navLinkBase,
                          display: 'block',
                          marginBottom: T.spacing[12],
                          fontSize: T.typography.size.sm,
                          fontWeight: T.typography.weight.regular,
                          letterSpacing: T.typography.tracking.wider,
                          color: T.colors.mist,
                          transition: 'color 150ms ease',
                        }}
                        onFocus={(e) => e.currentTarget.style.color = T.colors.obs}
                        onBlur={(e) => e.currentTarget.style.color = T.colors.mist}
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                  {/* EDITORIAL IMAGE */}
                  <div style={{ gridColumn: 'span 2', overflow: 'hidden', maxHeight: '240px' }}>
                    <img
                      src={megaHoverImage}
                      alt=""
                      aria-hidden="true"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 300ms ease', display: 'block' }}
                    />
                  </div>
                </div>
              )}
            </div>

            <Link to="/about" style={navLinkBase}>
              Editorial
              <span style={{
                display: 'block',
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: location.pathname === '/about' ? '100%' : '0',
                height: '1px',
                backgroundColor: 'currentColor',
                transition: 'width 300ms ease',
                transformOrigin: 'left',
              }} />
            </Link>
          </div>
        )}

        {/* ICONS */}
        <div style={{ display: 'flex', gap: T.spacing[8], alignItems: 'center' }}>

          {/* INLINE SEARCH */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {isSearchExpanded ? (
              <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', gap: T.spacing[8] }}>
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid currentColor',
                    outline: 'none',
                    color: 'inherit',
                    fontFamily: T.typography.fonts.body,
                    fontSize: T.typography.size.xs,
                    letterSpacing: T.typography.tracking.wider,
                    padding: '4px 0',
                    width: '160px',
                    transition: 'width 300ms ease',
                  }}
                  onBlur={() => { if (!searchQuery) setIsSearchExpanded(false); }}
                />
                <button type="button" onClick={() => { setIsSearchExpanded(false); setSearchQuery(''); }} style={{ ...iconBtn, padding: '4px' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </form>
            ) : (
              <button onClick={() => setIsSearchExpanded(true)} style={iconBtn} aria-label="Search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            )}
          </div>

          {/* ACCOUNT (desktop only) */}
          {!isMobile && (
            <Link to={user ? '/account' : '/login'} style={iconBtn} aria-label={user ? 'Account' : 'Sign In'}>
              {user ? (
                <div style={{
                  width: '26px', height: '26px', borderRadius: '50%',
                  border: '1px solid currentColor',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '10px', fontWeight: T.typography.weight.bold,
                  fontFamily: T.typography.fonts.body,
                  letterSpacing: 0,
                }}>
                  {(user.user_metadata?.first_name || user.email || 'U')[0].toUpperCase()}
                </div>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
              )}
            </Link>
          )}

          {/* CART */}
          <Link to="/cart" style={iconBtn} aria-label={`Cart (${cartCount} items)`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" />
              <line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: '2px', right: '2px',
                backgroundColor: T.colors.ember,
                color: T.colors.white,
                fontSize: '9px', fontWeight: T.typography.weight.bold,
                width: '15px', height: '15px',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                animation: shouldPulse ? 'cartPulse 700ms ease' : 'none',
                fontVariantNumeric: 'tabular-nums',
              }}>
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </Link>

          {/* HAMBURGER (mobile) */}
          {isMobile && (
            <button onClick={() => setIsMobileMenuOpen(true)} style={iconBtn} aria-label="Menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="3" y1="8" x2="21" y2="8" /><line x1="3" y1="16" x2="21" y2="16" />
              </svg>
            </button>
          )}
        </div>
      </nav>

      {/* MOBILE FULL-SCREEN OVERLAY */}
      <Drawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        side="left"
        title=""
      >
        <div style={{ paddingTop: T.spacing[16] }}>
          {/* BRAND */}
          <p style={{ fontSize: '10px', letterSpacing: T.typography.tracking.ultra, fontWeight: T.typography.weight.bold, color: T.colors.mist, textTransform: 'uppercase', marginBottom: T.spacing[48] }}>
            Menu
          </p>

          {[
            { label: 'Shop All', path: '/shop', delay: '80ms' },
            { label: 'Apparel', path: '/shop/apparel', delay: '140ms' },
            { label: 'Accessories', path: '/shop/accessories', delay: '200ms' },
            { label: 'Lifestyle', path: '/shop/lifestyle', delay: '260ms' },
            { label: 'Editorial', path: '/about', delay: '320ms' },
          ].map(({ label, path, delay }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                display: 'block',
                textDecoration: 'none',
                color: T.colors.obs,
                fontFamily: T.typography.fonts.heading,
                fontSize: T.typography.size['2xl'],
                fontWeight: T.typography.weight.regular,
                marginBottom: T.spacing[32],
                opacity: 0,
                animation: isMobileMenuOpen ? `mobileLink 400ms ${delay} cubic-bezier(0.16, 1, 0.3, 1) forwards` : 'none',
              }}
            >
              {label}
            </Link>
          ))}

          <div style={{ borderTop: '1px solid #E8E5E0', paddingTop: T.spacing[32], marginTop: T.spacing[16] }}>
            <Link
              to={user ? '/account' : '/login'}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                display: 'block',
                textDecoration: 'none',
                color: T.colors.mist,
                fontFamily: T.typography.fonts.body,
                fontSize: T.typography.size.sm,
                fontWeight: T.typography.weight.semibold,
                letterSpacing: T.typography.tracking.wider,
                textTransform: 'uppercase',
                marginBottom: T.spacing[24],
              }}
            >
              {user ? `My Account (${user.user_metadata?.first_name || user.email})` : 'Sign In'}
            </Link>
            {user && (
              <button
                onClick={() => { signOut(); setIsMobileMenuOpen(false); }}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  color: T.colors.mist, fontFamily: T.typography.fonts.body,
                  fontSize: T.typography.size.sm, fontWeight: T.typography.weight.semibold,
                  letterSpacing: T.typography.tracking.wider, textTransform: 'uppercase',
                }}
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default Navbar;
