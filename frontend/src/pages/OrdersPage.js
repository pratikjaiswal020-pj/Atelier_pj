import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useAuth } from '../context/AuthContext';
import { useBreakpoints } from '../hooks/useMediaQuery';
import Skeleton from '../components/ui/Skeleton';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isMobile } = useBreakpoints();

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setOrders([
        { 
          id: 'AT-83921', 
          date: '2026-03-10', 
          total: 825.00, 
          status: 'Delivered', 
          items: [
            { name: 'Oversized Silk Coat', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=300' }
          ] 
        },
        { 
          id: 'AT-83410', 
          date: '2026-02-24', 
          total: 350.00, 
          status: 'Shipped', 
          items: [
            { name: 'Wool Trousers', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=300' }
          ] 
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const containerStyle = {
    padding: isMobile ? `120px ${T.spacing[32]}` : `${T.spacing[128]} ${T.spacing[64]}`,
    backgroundColor: T.colors.chalk,
    minHeight: '100vh',
    maxWidth: '1000px',
    margin: '0 auto',
  };

  const orderCardStyle = {
    backgroundColor: T.colors.white,
    padding: T.spacing[32],
    border: '1px solid #EEE',
    marginBottom: T.spacing[32],
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : '80px 1fr auto auto',
    gap: T.spacing[32],
    alignItems: 'center',
    transition: T.transitions.base,
  };

  if (loading) return (
    <div style={containerStyle}>
      <Skeleton width="40%" height="48px" style={{ marginBottom: T.spacing[64] }} />
      <Skeleton height="150px" style={{ marginBottom: T.spacing[24] }} />
      <Skeleton height="150px" />
    </div>
  );

  return (
    <div style={containerStyle}>
      <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], marginBottom: T.spacing[64], fontWeight: '400' }}>Order History</h1>

      {orders.length > 0 ? (
        <div>
          {orders.map(order => (
            <div key={order.id} style={orderCardStyle}>
              {/* IMAGE */}
              <div style={{ width: '80px', aspectRatio: '3/4', backgroundColor: '#F9F9F9' }}>
                <img src={order.items[0].image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              {/* DETAILS */}
              <div>
                <Link to={`/orders/${order.id}`} style={{ textDecoration: 'none', color: T.colors.obs, fontSize: T.typography.size.sm, fontWeight: '600', display: 'block', marginBottom: T.spacing[8] }}>
                  ORDER #{order.id}
                </Link>
                <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, margin: 0 }}>Placed on {new Date(order.date).toLocaleDateString()}</p>
                <p style={{ fontSize: T.typography.size.sm, marginTop: T.spacing[8] }}>{order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
              </div>

              {/* STATUS */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ 
                    width: '8px', 
                    height: '8px', 
                    borderRadius: '50%', 
                    backgroundColor: order.status === 'Delivered' ? T.colors.success : T.colors.sand 
                  }} />
                  <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{order.status}</span>
                </div>
              </div>

              {/* TOTAL & LINK */}
              <div style={{ textAlign: isMobile ? 'left' : 'right' }}>
                <p style={{ fontSize: T.typography.size.sm, fontWeight: '600', marginBottom: T.spacing[8] }}>${order.total.toFixed(2)}</p>
                <Link to={`/orders/${order.id}`} style={{ fontSize: '11px', textDecoration: 'underline', color: T.colors.mist, textTransform: 'uppercase', letterSpacing: '0.1em' }}>View Details</Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: T.spacing[96] }}>
          <p style={{ color: T.colors.mist, marginBottom: T.spacing[32] }}>You haven't placed any orders yet.</p>
          <Button variant="primary" onClick={() => navigate('/shop')}>Start Shopping</Button>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
