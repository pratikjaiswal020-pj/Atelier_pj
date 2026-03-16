import React, { useState, useEffect } from 'react';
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
  const [removedItems, setRemovedItems] = useState([]);

  const FREE_SHIPPING_THRESHOLD = 500;
  const shippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal);
  const progressPercent = Math.min(100, (cartTotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleRemove = (item) => {
    setRemovedItems(prev => [...prev, `${item._id}-${item.size}`]);
    setTimeout(() => {
      removeItem(item._id, item.size, item.color);
      setRemovedItems(prev => prev.filter(id => id !== `${item._id}-${item.size}`));
    }, 400);
  };

  const containerStyle = {
    padding: isMobile ? `120px ${T.spacing[32]}` : `${T.spacing[128]} ${T.spacing[64]}`,
    backgroundColor: T.colors.chalk,
    minHeight: '100vh',
    maxWidth: '1440px',
    margin: '0 auto',
  };

  const cartGridStyle = {
    display: isMobile ? 'flex' : 'grid',
    flexDirection: isMobile ? 'column' : 'unset',
    gridTemplateColumns: isDesktop ? '1.5fr 0.5fr' : '1fr 1fr',
    gap: T.spacing[64],
    alignItems: 'flex-start',
  };

  const itemStyle = (id) => ({
    display: 'grid',
    gridTemplateColumns: '100px 1fr auto',
    gap: T.spacing[24],
    padding: `${T.spacing[32]} 0`,
    borderBottom: '1px solid #EEE',
    opacity: removedItems.includes(id) ? 0 : 1,
    height: removedItems.includes(id) ? 0 : 'auto',
    overflow: 'hidden',
    transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
  });

  if (cart.length === 0 && removedItems.length === 0) {
    return (
      <div style={containerStyle}>
        <div style={{ textAlign: 'center', padding: T.spacing[128] }}>
          <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], marginBottom: T.spacing[24], fontWeight: '400' }}>Your bag is empty</h1>
          <p style={{ color: T.colors.mist, marginBottom: T.spacing[48] }}>Discover our collection of curated essentials.</p>
          <Button variant="primary" onClick={() => navigate('/shop')}>Start Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], marginBottom: T.spacing[64], fontWeight: '400' }}>Shopping Bag</h1>

      {/* FREE SHIPPING BAR */}
      <div style={{ marginBottom: T.spacing[64] }}>
        <p style={{ fontSize: T.typography.size.sm, marginBottom: T.spacing[12], color: T.colors.obs }}>
          {shippingRemaining > 0 
            ? `You're $${shippingRemaining.toFixed(2)} away from free shipping` 
            : "You've earned free shipping!"}
        </p>
        <div style={{ width: '100%', height: '2px', backgroundColor: '#EEE', position: 'relative' }}>
          <div style={{ 
            height: '100%', 
            width: `${progressPercent}%`, 
            backgroundColor: T.colors.obs, 
            transition: 'width 600ms cubic-bezier(0.16, 1, 0.3, 1)' 
          }} />
        </div>
      </div>

      <div style={cartGridStyle}>
        {/* LIST */}
        <div style={{ width: '100%' }}>
          {cart.map(item => {
            const itemId = `${item._id}-${item.size}`;
            return (
              <div key={itemId} style={itemStyle(itemId)}>
                <img src={item.images?.[0] || 'https://via.placeholder.com/100x133'} alt={item.name} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[8] }}>
                  <Link to={`/product/${item._id}`} style={{ textDecoration: 'none', color: T.colors.obs, fontSize: T.typography.size.sm, fontWeight: '600' }}>{item.name}</Link>
                  <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, margin: 0 }}>Size: {item.size}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: T.spacing[12], marginTop: T.spacing[8] }}>
                    <button 
                      onClick={() => updateQty(item._id, item.qty - 1, item.size, item.color)}
                      style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', padding: '0 4px' }}
                    >
                      -
                    </button>
                    <span style={{ fontSize: T.typography.size.sm, width: '20px', textAlign: 'center' }}>{item.qty}</span>
                    <button 
                      onClick={() => updateQty(item._id, item.qty + 1, item.size, item.color)}
                      style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', padding: '0 4px' }}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: T.typography.size.sm }}>${(item.price * item.qty).toFixed(2)}</span>
                  <button 
                    onClick={() => handleRemove(item)}
                    style={{ background: 'none', border: 'none', fontSize: '10px', textDecoration: 'underline', cursor: 'pointer', color: T.colors.mist, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
          
          {/* UPSELL */}
          <div style={{ marginTop: T.spacing[96] }}>
            <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.lg, marginBottom: T.spacing[32], fontWeight: '400' }}>Complete the look</h3>
            <div style={{ display: 'flex', gap: T.spacing[32], overflowX: 'auto', paddingBottom: T.spacing[16] }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ minWidth: '150px', flex: '0 0 auto' }}>
                  <img src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=300&q=80" alt="" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', marginBottom: T.spacing[12] }} />
                  <p style={{ fontSize: '11px', fontWeight: '600', margin: 0, textTransform: 'uppercase' }}>Classic Trouser</p>
                  <p style={{ fontSize: '11px', color: T.colors.mist }}>$220.00</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SUMMARY */}
        <div style={{ 
          position: isDesktop ? 'sticky' : 'static', 
          top: '120px', 
          width: '100%',
          padding: T.spacing[32],
          backgroundColor: isDesktop ? T.colors.white : 'transparent',
          border: isDesktop ? '1px solid #EEE' : 'none'
        }}>
          <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[32], fontWeight: '400' }}>Summary</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[16], borderBottom: '1px solid #EEE', paddingBottom: T.spacing[32], marginBottom: T.spacing[32] }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.sm }}>
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.sm }}>
              <span>Shipping</span>
              <span>{cartTotal > FREE_SHIPPING_THRESHOLD ? 'FREE' : '$25.00'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.sm }}>
              <span>Tax</span>
              <span>$0.00</span>
            </div>

            <div style={{ marginTop: T.spacing[16] }}>
              <button 
                onClick={() => setPromoOpen(!promoOpen)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: T.typography.size.xs, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.1em', padding: 0, color: T.colors.obs }}
              >
                {promoOpen ? '- Hide Promo Code' : '+ Add Promo Code'}
              </button>
              {promoOpen && (
                <div style={{ marginTop: T.spacing[16], display: 'flex', gap: T.spacing[8] }}>
                  <Input 
                    label="PROMO CODE" 
                    value={promoCode} 
                    onChange={(e) => setPromoCode(e.target.value)}
                    style={{ marginBottom: 0 }}
                  />
                  <Button style={{ height: '48px', padding: `0 ${T.spacing[24]}` }}>Apply</Button>
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.lg, fontWeight: '600', marginBottom: T.spacing[32] }}>
            <span>Total</span>
            <span>${(cartTotal + (cartTotal > FREE_SHIPPING_THRESHOLD ? 0 : 25)).toFixed(2)}</span>
          </div>

          <Button 
            variant="primary" 
            size="lg" 
            style={{ width: '100%' }}
            onClick={() => navigate('/checkout')}
          >
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
