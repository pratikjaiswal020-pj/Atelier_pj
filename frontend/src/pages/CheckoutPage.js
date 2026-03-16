import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { T } from '../styles/tokens';
import { useCart } from '../context/CartContext';
import { useBreakpoints } from '../hooks/useMediaQuery';
import useToast from '../hooks/useToast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const STEPS = ['SHIPPING', 'PAYMENT', 'REVIEW'];

const CheckoutPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { cart, cartTotal, clearCart } = useCart();
  const { isMobile, isDesktop } = useBreakpoints();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const [shippingData, setShippingData] = useState({
    firstName: '', lastName: '', address: '', city: '', zip: '', country: 'US'
  });
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    if (currentStep === 0) {
      if (!shippingData.firstName || !shippingData.address || !shippingData.city || !shippingData.zip) {
        addToast('Please fill in all shipping details', 'error');
        return;
      }
    }
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => setCurrentStep(prev => prev - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      addToast('Order placed successfully', 'success');
      const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();
      clearCart();
      navigate(`/order-success/${orderId}`);
    }, 2000);
  };

  const containerStyle = {
    padding: isMobile ? `120px ${T.spacing[32]}` : `${T.spacing[128]} ${T.spacing[64]}`,
    backgroundColor: T.colors.chalk,
    minHeight: '100vh',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const stepIndicatorStyle = (index) => ({
    flex: 1,
    height: '2px',
    backgroundColor: currentStep >= index ? T.colors.obs : '#EEE',
    transition: 'all 600ms cubic-bezier(0.16, 1, 0.3, 1)',
    position: 'relative',
  });

  const stepLabelStyle = (index) => ({
    position: 'absolute',
    top: '-32px',
    left: 0,
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.15em',
    color: currentStep >= index ? T.colors.obs : T.colors.mist,
    transition: T.transitions.base,
  });

  return (
    <div style={containerStyle}>
      {/* STEP INDICATOR */}
      <div style={{ display: 'flex', gap: T.spacing[8], marginBottom: T.spacing[96], marginTop: T.spacing[32] }}>
        {STEPS.map((step, i) => (
          <div key={step} style={stepIndicatorStyle(i)}>
            <span style={stepLabelStyle(i)}>{step}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isDesktop ? '1fr 400px' : '1fr', gap: T.spacing[96] }}>
        
        {/* MAIN FORM */}
        <div style={{ overflow: 'hidden' }}>
          <div style={{ 
            display: 'flex', 
            width: '300%', 
            transform: `translateX(-${(currentStep * 100) / 3}%)`,
            transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)'
          }}>
            
            {/* STEP 1: SHIPPING */}
            <div style={{ width: '33.33%', paddingRight: isDesktop ? T.spacing[48] : 0 }}>
              <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[48], fontWeight: '400' }}>Shipping Address</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: T.spacing[24] }}>
                <Input label="FIRST NAME" value={shippingData.firstName} onChange={e => setShippingData({...shippingData, firstName: e.target.value})} />
                <Input label="LAST NAME" value={shippingData.lastName} onChange={e => setShippingData({...shippingData, lastName: e.target.value})} />
              </div>
              <Input label="ADDRESS" value={shippingData.address} onChange={e => setShippingData({...shippingData, address: e.target.value})} />
              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: T.spacing[24] }}>
                <Input label="CITY" value={shippingData.city} onChange={e => setShippingData({...shippingData, city: e.target.value})} />
                <Input label="ZIP CODE" value={shippingData.zip} onChange={e => setShippingData({...shippingData, zip: e.target.value})} />
              </div>
              <Button size="lg" style={{ width: '100%', marginTop: T.spacing[32] }} onClick={handleNext}>Continue to Payment</Button>
            </div>

            {/* STEP 2: PAYMENT */}
            <div style={{ width: '33.33%', padding: `0 ${isDesktop ? T.spacing[48] : 0}` }}>
              <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[48], fontWeight: '400' }}>Payment Method</h2>
              <div style={{ 
                padding: T.spacing[32], 
                border: `1px solid ${T.colors.obs}`, 
                marginBottom: T.spacing[48],
                backgroundColor: T.colors.white 
              }}>
                <CardElement options={{
                  style: {
                    base: {
                      fontSize: '16px',
                      fontFamily: 'system-ui, sans-serif',
                      color: '#0A0A0A',
                      '::placeholder': { color: '#9B9B9B' },
                    },
                  }
                }} />
              </div>
              <div style={{ display: 'flex', gap: T.spacing[16] }}>
                <Button variant="ghost" onClick={handleBack}>Back</Button>
                <Button size="lg" style={{ flex: 1 }} onClick={handleNext}>Review Order</Button>
              </div>
            </div>

            {/* STEP 3: REVIEW */}
            <div style={{ width: '33.33%', paddingLeft: isDesktop ? T.spacing[48] : 0 }}>
              <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[48], fontWeight: '400' }}>Review & Place Order</h2>
              <div style={{ backgroundColor: T.colors.white, padding: T.spacing[32], border: '1px solid #EEE', marginBottom: T.spacing[48] }}>
                <h3 style={{ fontSize: '12px', fontWeight: '700', marginBottom: T.spacing[16], letterSpacing: '0.1em' }}>SHIPPING TO:</h3>
                <p style={{ fontSize: T.typography.size.sm, color: T.colors.mist, margin: 0 }}>
                  {shippingData.firstName} {shippingData.lastName}<br />
                  {shippingData.address}<br />
                  {shippingData.city}, {shippingData.zip}
                </p>
              </div>
              <div style={{ display: 'flex', gap: T.spacing[16] }}>
                <Button variant="ghost" onClick={handleBack}>Back</Button>
                <Button 
                  size="lg" 
                  style={{ flex: 1 }} 
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? 'PROCESSING...' : `PAY $${(cartTotal + 25).toFixed(2)}`}
                </Button>
              </div>
            </div>

          </div>
        </div>

        {/* SUMMARY PANEL */}
        <div style={{ 
          padding: T.spacing[32], 
          border: '1px solid #EEE', 
          backgroundColor: T.colors.white,
          height: 'fit-content',
          position: isDesktop ? 'sticky' : 'static',
          top: '120px'
        }}>
          <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.lg, marginBottom: T.spacing[32], fontWeight: '400' }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[16], borderBottom: '1px solid #EEE', paddingBottom: T.spacing[24], marginBottom: T.spacing[24] }}>
            {cart.map(item => (
              <div key={`${item._id}-${item.size}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.xs }}>
                <span style={{ color: T.colors.mist }}>{item.qty}x {item.name}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.sm, fontWeight: '600' }}>
            <span>Total</span>
            <span>${(cartTotal + 25).toFixed(2)}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CheckoutPage;
