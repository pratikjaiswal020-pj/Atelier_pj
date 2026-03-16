import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { T } from '../styles/tokens';
import Button from '../components/ui/Button';

const OrderSuccessPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundColor: T.colors.chalk,
      padding: T.spacing[32]
    }}>
      <div style={{ 
        maxWidth: '500px', 
        width: '100%', 
        textAlign: 'center', 
        backgroundColor: T.colors.white, 
        padding: T.spacing[64],
        border: '1px solid #EEE'
      }}>
        <div style={{ marginBottom: T.spacing[32] }}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="31" stroke={T.colors.obs} strokeWidth="2" />
            <path d="M20 32L28 40L44 24" stroke={T.colors.obs} strokeWidth="2" strokeLinecap="square" />
          </svg>
        </div>

        <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['2xl'], marginBottom: T.spacing[16], fontWeight: '400' }}>Thank You</h1>
        <p style={{ color: T.colors.mist, marginBottom: T.spacing[48], fontSize: T.typography.size.sm }}>
          Order #{id} has been placed successfully. A confirmation email has been sent to your inbox.
        </p>

        <div style={{ backgroundColor: T.colors.chalk, padding: T.spacing[24], marginBottom: T.spacing[48], textAlign: 'left' }}>
          <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.1em', marginBottom: T.spacing[8] }}>WHAT'S NEXT?</p>
          <p style={{ fontSize: '12px', color: T.colors.obs, margin: 0 }}>We are preparing your package for shipment. You will receive a tracking link once it's on its way.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[16] }}>
          <Button variant="primary" onClick={() => navigate('/shop')}>Continue Shopping</Button>
          <Link to="/orders" style={{ fontSize: '11px', color: T.colors.mist, textDecoration: 'underline' }}>View Order History</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
