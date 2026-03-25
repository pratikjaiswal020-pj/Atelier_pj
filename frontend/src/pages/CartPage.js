import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useCart } from '../context/CartContext';
import { useBreakpoints } from '../hooks/useMediaQuery';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const CartPage = () => {
  const { cart, updateQty, removeItem, cartTotal } = useCart();
  const { isMobile, isDesktop } = useBreakpoints();
  const navigate = useNavigate();
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [removingIds, setRemovingIds] = useState(new Set());
  const [qtyPressed, setQtyPressed] = useState(null); // tracks which button is pressed

  const FREE_SHIPPING_THRESHOLD = 500;
  const shipping = cartTotal > FREE_SHIPPING_THRESHOLD ? 0 : 25;
  const shippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal);
  const progressPct = Math.min(100, (cartTotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleRemove = (item) => {
    const key = `${item._id}-${item.size}`;
    setRemovingIds(prev => new Set([...prev, key]));
    setTimeout(() => {
      removeItem(item._id, item.size, item.color);
      setRemovingIds(prev => { const s = new Set(prev); s.delete(key); return s; });
    }, 450);
  };

  const getImageUrl = (img) => {
    if (!img) return 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=200&q=80';
    if (typeof img === 'string' && img.startsWith('http')) return img;
    return 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=200&q=80';
  };

  if (cart.length === 0 && removingIds.size === 0) return (
    <div style={{ backgroundColor: T.colors.chalk, minHeight: '100vh', padding: `${T.spacing[128]} ${T.spacing[32]}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '400px' }}>
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={T.colors.mist} strokeWidth="1" style={{ marginBottom: T.spacing[32], display: 'block', margin: `0 auto ${T.spacing[32]}` }}>
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['2xl'], marginBottom: T.spacing[16], fontWeight: T.typography.weight.regular }}>Your bag is empty</h1>
        <p style={{ color: T.colors.mist, marginBottom: T.spacing[48], fontSize: T.typography.size.sm, lineHeight: T.typography.lineHeight.relaxed }}>
          Discover our curated collection of considered essentials.
        </p>
        <Button onClick={() => navigate('/shop')} size="lg" style={{ width: '100%' }}>Start Shopping</Button>
      </div>
    </div>
  );

  return (
    <div style={{ backgroundColor: T.colors.chalk, minHeight: '100vh', padding: `${T.spacing[128]} ${isMobile ? T.spacing[24] : T.spacing[64]}` }}>
      <div style={{ maxWidth: T.maxWidth.container, margin: '0 auto' }}>
        <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], marginBottom: T.spacing[48], fontWeight: T.typography.weight.regular }}>
          Shopping Bag
        </h1>

        {/* FREE SHIPPING PROGRESS */}
        <div style={{ marginBottom: T.spacing[64] }}>
          <p style={{ fontSize: T.typography.size.sm, marginBottom: T.spacing[12], color: T.colors.obs }}>
            {shippingRemaining > 0
              ? <>Spend <strong>${shippingRemaining.toFixed(2)}</strong> more for free shipping</>
              : <span style={{ color: T.colors.success }}>✓ You've unlocked free shipping!</span>
            }
          </p>
          <div style={{ width: '100%', height: '2px', backgroundColor: '#E2DFD8', position: 'relative', overflow: 'hidden' }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, height: '100%',
              width: `${progressPct}%`,
              backgroundColor: progressPct >= 100 ? T.colors.success : T.colors.obs,
              transition: 'width 600ms cubic-bezier(0.16, 1, 0.3, 1)',
            }} />
          </div>
        </div>

        {/* GRID */}
        <div style={{
          display: isMobile ? 'flex' : 'grid',
          flexDirection: 'column',
          gridTemplateColumns: isDesktop ? '1.6fr 0.4fr' : '1fr',
          gap: T.spacing[96],
          alignItems: 'flex-start',
        }}>

          {/* ITEMS */}
          <div>
            {cart.map(item => {
              const key = `${item._id}-${item.size}`;
              const isRemoving = removingIds.has(key);
              return (
                <div
                  key={key}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '80px 1fr auto' : '110px 1fr auto',
                    gap: T.spacing[24],
                    padding: `${T.spacing[32]} 0`,
                    borderBottom: '1px solid #E8E5E0',
                    opacity: isRemoving ? 0 : 1,
                    maxHeight: isRemoving ? '0px' : '300px',
                    overflow: 'hidden',
                    transition: 'opacity 400ms ease, max-height 400ms ease',
                  }}
                >
                  {/* THUMB */}
                  <Link to={`/product/${item._id}`}>
                    <img
                      src={getImageUrl(Array.isArray(item.images) ? item.images[0] : item.images)}
                      alt={item.name}
                      style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block', backgroundColor: '#EDEAE3' }}
                    />
                  </Link>

                  {/* INFO */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[8] }}>
                    <Link to={`/product/${item._id}`} style={{ textDecoration: 'none', color: T.colors.obs, fontSize: T.typography.size.sm, fontWeight: T.typography.weight.semibold }}>
                      {item.name}
                    </Link>
                    <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, margin: 0, letterSpacing: T.typography.tracking.wide }}>
                      Size: {item.size}
                    </p>

                    {/* QTY STEPPER */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: T.spacing[0], marginTop: T.spacing[8], border: '1px solid #E2DFD8', width: 'fit-content' }}>
                      {['-', '+'].map((btn, bi) => {
                        const pressKey = `${key}-${btn}`;
                        return (
                          <button
                            key={btn}
                            onMouseDown={() => setQtyPressed(pressKey)}
                            onMouseUp={() => { setQtyPressed(null); bi === 0 ? updateQty(item._id, item.qty - 1, item.size, item.color) : updateQty(item._id, item.qty + 1, item.size, item.color); }}
                            onMouseLeave={() => setQtyPressed(null)}
                            style={{
                              background: 'none', border: 'none', cursor: 'pointer',
                              width: '36px', height: '36px',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '18px', color: T.colors.obs,
                              transform: qtyPressed === pressKey ? 'scale(0.85)' : 'scale(1)',
                              transition: 'transform 100ms ease',
                            }}
                          >
                            {btn}
                          </button>
                        );
                      })}
                      <span style={{ width: '32px', textAlign: 'center', fontSize: T.typography.size.sm, fontVariantNumeric: 'tabular-nums', fontWeight: T.typography.weight.semibold }}>
                        {item.qty}
                      </span>
                    </div>
                  </div>

                  {/* PRICE + REMOVE */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: T.typography.size.sm, fontVariantNumeric: 'tabular-nums', fontWeight: T.typography.weight.semibold }}>
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleRemove(item)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: '10px', color: T.colors.mist,
                        textTransform: 'uppercase', letterSpacing: T.typography.tracking.wider,
                        fontFamily: T.typography.fonts.body,
                        textDecoration: 'underline', textUnderlineOffset: '3px',
                        transition: 'color 150ms ease',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = T.colors.obs}
                      onMouseLeave={(e) => e.currentTarget.style.color = T.colors.mist}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            {/* UPSELL */}
            <div style={{ marginTop: T.spacing[96] }}>
              <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[32], fontWeight: T.typography.weight.regular }}>
                Complete the Look
              </h3>
              <div style={{ display: 'flex', gap: T.spacing[24], overflowX: 'auto', paddingBottom: T.spacing[16] }}>
                {[
                  { label: 'Classic Trouser', price: '220.00', img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=300&q=80' },
                  { label: 'Silk Blouse', price: '185.00', img: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=300&q=80' },
                  { label: 'Leather Belt', price: '95.00', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=300&q=80' },
                ].map((up, i) => (
                  <div key={i} style={{ minWidth: '140px', flexShrink: 0 }}>
                    <img src={up.img} alt={up.label} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', marginBottom: T.spacing[12], display: 'block', backgroundColor: '#EDEAE3' }} />
                    <p style={{ fontSize: '11px', fontWeight: T.typography.weight.bold, margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: T.typography.tracking.wider }}>{up.label}</p>
                    <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, margin: 0, fontVariantNumeric: 'tabular-nums' }}>${up.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <div style={{
            position: isDesktop ? 'sticky' : 'static',
            top: '96px',
            backgroundColor: T.colors.white,
            border: '1px solid #E8E5E0',
            padding: T.spacing[48],
          }}>
            <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[32], fontWeight: T.typography.weight.regular }}>Order Summary</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[16], borderBottom: '1px solid #E8E5E0', paddingBottom: T.spacing[32], marginBottom: T.spacing[32] }}>
              {[
                { label: 'Subtotal', value: `$${cartTotal.toFixed(2)}` },
                { label: 'Shipping', value: shipping === 0 ? 'Free' : '$25.00' },
                { label: 'Tax', value: '$0.00' },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.sm }}>
                  <span style={{ color: T.colors.mist }}>{label}</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>{value}</span>
                </div>
              ))}

              {/* PROMO CODE */}
              <div>
                <button
                  onClick={() => setPromoOpen(!promoOpen)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: T.typography.size.xs, fontWeight: T.typography.weight.semibold,
                    textTransform: 'uppercase', letterSpacing: T.typography.tracking.wider,
                    fontFamily: T.typography.fonts.body, color: T.colors.obs, padding: 0,
                    textDecoration: 'underline', textUnderlineOffset: '3px',
                  }}
                >
                  {promoOpen ? '− Hide promo code' : '+ Have a promo code?'}
                </button>
                {promoOpen && (
                  <div style={{ marginTop: T.spacing[16], display: 'flex', gap: T.spacing[8] }}>
                    <div style={{ flex: 1, marginBottom: 0 }}>
                      <Input label="Promo Code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} style={{ marginBottom: 0 }} />
                    </div>
                    <Button size="sm" style={{ height: '48px', marginTop: '10px', flexShrink: 0 }}>Apply</Button>
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.lg, fontWeight: T.typography.weight.semibold, marginBottom: T.spacing[32] }}>
              <span>Total</span>
              <span style={{ fontVariantNumeric: 'tabular-nums' }}>${(cartTotal + shipping).toFixed(2)}</span>
            </div>

            <Button variant="primary" size="lg" style={{ width: '100%' }} onClick={() => navigate('/checkout')}>
              Checkout
            </Button>

            <p style={{ textAlign: 'center', marginTop: T.spacing[16], fontSize: T.typography.size.xs, color: T.colors.mist }}>
              Secure checkout · Free returns
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
