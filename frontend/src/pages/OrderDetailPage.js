import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useBreakpoints } from '../hooks/useMediaQuery';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';

const STEPS = ['Ordered', 'Paid', 'Processing', 'Shipped', 'Delivered'];

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isMobile } = useBreakpoints();

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setOrder({
        id: id,
        date: '2026-03-10',
        total: 825.00,
        subtotal: 800.00,
        shipping: 25.00,
        status: 'Processing',
        shippingAddress: {
          name: 'Jane Doe',
          street: '123 Atelier Street',
          city: 'London',
          zip: 'W1 2AB',
          country: 'UK'
        },
        items: [
          { _id: '1', name: 'Oversized Silk Coat', price: 800.00, qty: 1, size: 'M', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=300' }
        ]
      });
      setLoading(false);
    }, 800);
  }, [id]);

  const containerStyle = {
    padding: isMobile ? `120px ${T.spacing[32]}` : `${T.spacing[128]} ${T.spacing[64]}`,
    backgroundColor: T.colors.chalk,
    minHeight: '100vh',
    maxWidth: '1000px',
    margin: '0 auto',
  };

  const currentStepIndex = STEPS.indexOf(order?.status || 'Ordered');

  if (loading) return (
    <div style={containerStyle}>
      <Skeleton width="40%" height="40px" style={{ marginBottom: T.spacing[64] }} />
      <Skeleton height="100px" style={{ marginBottom: T.spacing[48] }} />
      <Skeleton height="300px" />
    </div>
  );

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: T.spacing[64] }}>
        <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], fontWeight: '400' }}>Order #{order.id}</h1>
        <Button variant="ghost" style={{ fontSize: '11px', textDecoration: 'underline' }} onClick={() => window.print()}>Print Receipt</Button>
      </div>

      {/* PROGRESS TRACKER */}
      <div style={{ marginBottom: T.spacing[96] }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: T.spacing[24] }}>
          {STEPS.map((step, i) => (
            <div key={step} style={{ textAlign: 'center', flex: 1, position: 'relative' }}>
              <div style={{ 
                width: '12px', 
                height: '12px', 
                borderRadius: '50%', 
                backgroundColor: i <= currentStepIndex ? T.colors.obs : '#EEE',
                margin: '0 auto',
                zIndex: 2,
                position: 'relative'
              }} />
              <p style={{ 
                fontSize: '10px', 
                fontWeight: '700', 
                marginTop: T.spacing[12], 
                color: i <= currentStepIndex ? T.colors.obs : T.colors.mist,
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                {step}
              </p>
              {i < STEPS.length - 1 && (
                <div style={{ 
                  position: 'absolute', 
                  top: '6px', 
                  left: '50%', 
                  width: '100%', 
                  height: '1px', 
                  backgroundColor: i < currentStepIndex ? T.colors.obs : '#EEE',
                  zIndex: 1
                }} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: T.spacing[64] }}>
        {/* ITEMS */}
        <div>
          <h3 style={{ fontSize: '12px', fontWeight: '700', marginBottom: T.spacing[24], textTransform: 'uppercase', letterSpacing: '0.15em' }}>ORDERED ITEMS</h3>
          {order.items.map(item => (
            <div key={item._id} style={{ display: 'flex', gap: T.spacing[24], padding: `${T.spacing[24]} 0`, borderBottom: '1px solid #EEE' }}>
              <img src={item.image} alt="" style={{ width: '80px', aspectRatio: '3/4', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: T.typography.size.sm, fontWeight: '600', margin: 0 }}>{item.name}</p>
                <p style={{ fontSize: '11px', color: T.colors.mist, marginTop: T.spacing[4] }}>Size: {item.size} | Qty: {item.qty}</p>
                <Button variant="ghost" style={{ padding: 0, marginTop: T.spacing[12], fontSize: '10px' }}>Buy Again</Button>
              </div>
              <span style={{ fontSize: T.typography.size.sm }}>${item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* DETAILS PANEL */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[48] }}>
          <div>
            <h3 style={{ fontSize: '12px', fontWeight: '700', marginBottom: T.spacing[16], textTransform: 'uppercase', letterSpacing: '0.15em' }}>DELIVERY ADDRESS</h3>
            <div style={{ padding: T.spacing[32], border: '1px solid #EEE', backgroundColor: T.colors.white }}>
              <p style={{ fontSize: T.typography.size.sm, lineHeight: 1.6, margin: 0 }}>
                {order.shippingAddress.name}<br />
                {order.shippingAddress.street}<br />
                {order.shippingAddress.city}, {order.shippingAddress.zip}<br />
                {order.shippingAddress.country}
              </p>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '12px', fontWeight: '700', marginBottom: T.spacing[16], textTransform: 'uppercase', letterSpacing: '0.15em' }}>TOTAL SUMMARY</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[12] }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.xs }}>
                <span style={{ color: T.colors.mist }}>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.xs }}>
                <span style={{ color: T.colors.mist }}>Shipping</span>
                <span>${order.shipping.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.sm, fontWeight: '700', marginTop: T.spacing[8], borderTop: '1px solid #EEE', paddingTop: T.spacing[16] }}>
                <span>Total Paid</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
