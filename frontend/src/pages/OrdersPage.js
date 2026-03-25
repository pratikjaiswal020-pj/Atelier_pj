import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useBreakpoints } from '../hooks/useMediaQuery';
import Skeleton from '../components/ui/Skeleton';
import Button from '../components/ui/Button';

const STATUS_CONFIG = {
  'Delivered':   { color: T.colors.success,  dot: '#4ade80', label: 'Delivered' },
  'Shipped':     { color: '#1565C0',          dot: '#60a5fa', label: 'Shipped' },
  'Processing':  { color: T.colors.ember,     dot: '#fb923c', label: 'Processing' },
  'Paid':        { color: T.colors.obs,       dot: T.colors.sand, label: 'Paid' },
  'Ordered':     { color: T.colors.mist,      dot: '#d1d5db', label: 'Ordered' },
};

const MOCK_ORDERS = [
  {
    id: 'AT-83921',
    date: '2026-03-10',
    total: 825.00,
    status: 'Delivered',
    items: [
      { name: 'Oversized Silk Coat', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=300&q=80' },
      { name: 'Wool Trousers', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=300&q=80' },
    ]
  },
  {
    id: 'AT-83410',
    date: '2026-02-24',
    total: 350.00,
    status: 'Shipped',
    items: [
      { name: 'Cashmere Sweater', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=300&q=80' },
    ]
  },
  {
    id: 'AT-82990',
    date: '2026-01-15',
    total: 195.00,
    status: 'Delivered',
    items: [
      { name: 'Leather Belt', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=300&q=80' },
    ]
  },
];

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isMobile } = useBreakpoints();
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => { setOrders(MOCK_ORDERS); setLoading(false); }, 900);
    return () => clearTimeout(t);
  }, []);

  if (loading) return (
    <div style={{ padding: `${T.spacing[128]} ${isMobile ? T.spacing[24] : T.spacing[64]}`, backgroundColor: T.colors.chalk, minHeight: '100vh', maxWidth: '900px', margin: '0 auto' }}>
      <Skeleton width="40%" height="48px" style={{ marginBottom: T.spacing[64] }} />
      {[0,1,2].map(i => <Skeleton key={i} height="120px" style={{ marginBottom: T.spacing[16] }} />)}
    </div>
  );

  return (
    <div style={{ backgroundColor: T.colors.chalk, minHeight: '100vh', padding: `${T.spacing[128]} ${isMobile ? T.spacing[24] : T.spacing[64]}` }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: T.spacing[64] }}>
          <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], fontWeight: T.typography.weight.regular, margin: 0 }}>
            Order History
          </h1>
          <span style={{ fontSize: T.typography.size.xs, color: T.colors.mist, letterSpacing: T.typography.tracking.wide }}>
            {orders.length} order{orders.length !== 1 ? 's' : ''}
          </span>
        </div>

        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: `${T.spacing[128]} ${T.spacing[32]}` }}>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={T.colors.mist} strokeWidth="1" style={{ display: 'block', margin: `0 auto ${T.spacing[32]}` }}>
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" /><line x1="9" y1="12" x2="15" y2="12" /><line x1="9" y1="16" x2="13" y2="16" />
            </svg>
            <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['2xl'], fontWeight: T.typography.weight.regular, marginBottom: T.spacing[16] }}>
              No orders yet
            </h3>
            <p style={{ color: T.colors.mist, marginBottom: T.spacing[48], fontSize: T.typography.size.sm }}>
              Your order history will appear here once you've made a purchase.
            </p>
            <Button onClick={() => navigate('/shop')} size="lg">Start Shopping</Button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {orders.map((order, idx) => {
              const statusCfg = STATUS_CONFIG[order.status] || STATUS_CONFIG['Ordered'];
              const formattedDate = new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

              return (
                <div
                  key={order.id}
                  style={{
                    display: 'flex',
                    gap: T.spacing[32],
                    padding: `${T.spacing[32]} 0`,
                    borderBottom: '1px solid #E8E5E0',
                    position: 'relative',
                  }}
                >
                  {/* TIMELINE LINE + DOT */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: '24px' }}>
                    <div style={{
                      width: '10px', height: '10px', borderRadius: '50%',
                      backgroundColor: statusCfg.dot,
                      border: `2px solid ${T.colors.white}`,
                      boxShadow: `0 0 0 1px ${statusCfg.dot}`,
                      marginTop: '4px',
                      flexShrink: 0,
                    }} />
                    {idx < orders.length - 1 && (
                      <div style={{ flex: 1, width: '1px', backgroundColor: '#E8E5E0', marginTop: '8px' }} />
                    )}
                  </div>

                  {/* ORDER THUMBNAILS */}
                  <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                    {order.items.slice(0, 2).map((item, i) => (
                      <div key={i} style={{ width: isMobile ? '60px' : '80px', aspectRatio: '3/4', backgroundColor: '#EDEAE3', overflow: 'hidden' }}>
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                      </div>
                    ))}
                    {order.items.length > 2 && (
                      <div style={{ width: isMobile ? '60px' : '80px', aspectRatio: '3/4', backgroundColor: '#EDEAE3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: T.typography.size.xs, color: T.colors.mist }}>
                        +{order.items.length - 2}
                      </div>
                    )}
                  </div>

                  {/* ORDER INFO */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', gap: T.spacing[16] }}>
                    <div>
                      <Link
                        to={`/orders/${order.id}`}
                        style={{
                          textDecoration: 'none', color: T.colors.obs,
                          fontSize: T.typography.size.sm, fontWeight: T.typography.weight.semibold,
                          display: 'block', marginBottom: T.spacing[8],
                          letterSpacing: T.typography.tracking.wide,
                        }}
                      >
                        Order #{order.id}
                      </Link>
                      <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, margin: `0 0 ${T.spacing[8]}` }}>{formattedDate}</p>
                      <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, margin: 0 }}>
                        {order.items.length} item{order.items.length > 1 ? 's' : ''} · {order.items.map(i => i.name).join(', ')}
                      </p>
                    </div>

                    {/* STATUS + TOTAL */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: isMobile ? 'flex-start' : 'flex-end', gap: T.spacing[8] }}>
                      {/* STATUS BADGE */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: statusCfg.dot }} />
                        <span style={{
                          fontSize: '10px',
                          fontWeight: T.typography.weight.bold,
                          letterSpacing: T.typography.tracking.widest,
                          textTransform: 'uppercase',
                          color: statusCfg.color,
                        }}>
                          {statusCfg.label}
                        </span>
                      </div>
                      <p style={{ fontSize: T.typography.size.sm, fontWeight: T.typography.weight.semibold, margin: 0, fontVariantNumeric: 'tabular-nums' }}>
                        ${order.total.toFixed(2)}
                      </p>
                      <Link
                        to={`/orders/${order.id}`}
                        style={{
                          fontSize: '11px',
                          color: T.colors.mist,
                          textDecoration: 'underline',
                          textUnderlineOffset: '3px',
                          textTransform: 'uppercase',
                          letterSpacing: T.typography.tracking.wider,
                        }}
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
