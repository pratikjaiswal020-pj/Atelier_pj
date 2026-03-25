import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { T } from '../styles/tokens';
import { useCart } from '../context/CartContext';
import { useBreakpoints } from '../hooks/useMediaQuery';
import useToast from '../hooks/useToast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const STEPS = [
  { key: 'SHIPPING', label: 'Shipping' },
  { key: 'PAYMENT', label: 'Payment' },
  { key: 'REVIEW', label: 'Review' },
];

const CheckoutPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { cart, cartTotal, clearCart } = useCart();
  const { isMobile, isDesktop } = useBreakpoints();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', address: '', city: '', zip: '', country: 'United States'
  });
  const [validated, setValidated] = useState({});

  const validate = (field, val) => {
    let ok = false;
    if (field === 'zip') ok = /^\d{4,10}$/.test(val.trim());
    else ok = val.trim().length > 1;
    setValidated(v => ({ ...v, [field]: ok }));
    return ok;
  };

  const handleNext = () => {
    if (currentStep === 0) {
      const required = ['firstName', 'address', 'city', 'zip'];
      const allValid = required.every(f => validate(f, shipping[f]));
      if (!allValid) { addToast('Please fill in all required fields', 'error'); return; }
    }
    setCurrentStep(s => s + 1);
  };

  const handlePay = async (e) => {
    e?.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addToast('Order placed successfully!', 'success');
      const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();
      clearCart();
      navigate(`/order-success/${orderId}`);
    }, 2200);
  };

  const totalWithShipping = cartTotal + (cartTotal > 500 ? 0 : 25);

  const StepDot = ({ index }) => {
    const done = currentStep > index;
    const active = currentStep === index;
    return (
      <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
        <div style={{
          width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
          backgroundColor: done ? T.colors.obs : active ? T.colors.obs : 'transparent',
          border: `1px solid ${(done || active) ? T.colors.obs : '#D0CEC9'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 300ms ease',
        }}>
          {done ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={T.colors.white} strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <span style={{ fontSize: '11px', color: active ? T.colors.white : T.colors.mist, fontWeight: T.typography.weight.bold }}>{index + 1}</span>
          )}
        </div>
        <div style={{ flex: 1, height: '1px', backgroundColor: done ? T.colors.obs : '#E2DFD8', margin: '0 8px', transition: 'background-color 400ms ease' }} />
      </div>
    );
  };

  return (
    <div style={{ backgroundColor: T.colors.chalk, minHeight: '100vh', padding: `${T.spacing[128]} ${isMobile ? T.spacing[24] : T.spacing[64]}` }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], fontWeight: T.typography.weight.regular, marginBottom: T.spacing[64] }}>
          Checkout
        </h1>

        {/* STEP INDICATOR */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: T.spacing[96] }}>
          {STEPS.map((step, i) => (
            <React.Fragment key={step.key}>
              <StepDot index={i} />
              {i < STEPS.length - 1 && null}
            </React.Fragment>
          ))}
          {/* Step labels below */}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: `-${T.spacing[80]}`, marginBottom: T.spacing[80] }}>
          {STEPS.map((step, i) => (
            <span key={step.key} style={{
              fontSize: '10px', fontWeight: T.typography.weight.bold,
              letterSpacing: T.typography.tracking.widest, textTransform: 'uppercase',
              color: currentStep >= i ? T.colors.obs : T.colors.mist,
              transition: 'color 300ms ease',
              flex: i < STEPS.length - 1 ? 1 : 'none',
            }}>{step.label}</span>
          ))}
        </div>

        {/* CONTENT */}
        <div style={{ display: 'grid', gridTemplateColumns: isDesktop ? '1fr 380px' : '1fr', gap: T.spacing[96] }}>

          {/* MAIN SLIDES */}
          <div style={{ overflow: 'hidden' }}>
            <div style={{
              display: 'flex',
              width: `${STEPS.length * 100}%`,
              transform: `translateX(-${(currentStep * 100) / STEPS.length}%)`,
              transition: 'transform 550ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}>

              {/* STEP 1 — SHIPPING */}
              <div style={{ width: `${100 / STEPS.length}%`, paddingRight: isDesktop ? T.spacing[48] : 0, boxSizing: 'border-box' }}>
                <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[48], fontWeight: T.typography.weight.regular }}>
                  Shipping Address
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: T.spacing[24] }}>
                  <Input label="First Name" value={shipping.firstName} onChange={e => { setShipping(s => ({ ...s, firstName: e.target.value })); validate('firstName', e.target.value); }} valid={validated.firstName} />
                  <Input label="Last Name" value={shipping.lastName} onChange={e => setShipping(s => ({ ...s, lastName: e.target.value }))} />
                </div>
                <Input label="Address" value={shipping.address} onChange={e => { setShipping(s => ({ ...s, address: e.target.value })); validate('address', e.target.value); }} valid={validated.address} />
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: T.spacing[24] }}>
                  <Input label="City" value={shipping.city} onChange={e => { setShipping(s => ({ ...s, city: e.target.value })); validate('city', e.target.value); }} valid={validated.city} />
                  <Input label="Zip / Postal" value={shipping.zip} onChange={e => { setShipping(s => ({ ...s, zip: e.target.value })); validate('zip', e.target.value); }} valid={validated.zip} />
                </div>
                <Button size="lg" style={{ width: '100%', marginTop: T.spacing[16] }} onClick={handleNext}>
                  Continue to Payment →
                </Button>
              </div>

              {/* STEP 2 — PAYMENT */}
              <div style={{ width: `${100 / STEPS.length}%`, padding: `0 ${isDesktop ? T.spacing[48] : 0}`, boxSizing: 'border-box' }}>
                <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[48], fontWeight: T.typography.weight.regular }}>
                  Payment Method
                </h2>
                <div style={{
                  padding: T.spacing[32],
                  border: `1px solid ${T.colors.obs}`,
                  marginBottom: T.spacing[48],
                  backgroundColor: T.colors.white,
                }}>
                  <p style={{ fontSize: '10px', letterSpacing: T.typography.tracking.widest, fontWeight: T.typography.weight.bold, textTransform: 'uppercase', color: T.colors.mist, marginBottom: T.spacing[16] }}>
                    Card Details
                  </p>
                  <CardElement options={{
                    style: { base: { fontSize: '16px', fontFamily: 'system-ui, sans-serif', color: T.colors.obs, '::placeholder': { color: T.colors.mist } } }
                  }} />
                </div>
                <div style={{ display: 'flex', gap: T.spacing[16] }}>
                  <Button variant="ghost" onClick={() => setCurrentStep(0)}>← Back</Button>
                  <Button size="lg" style={{ flex: 1 }} onClick={handleNext}>Review Order →</Button>
                </div>
              </div>

              {/* STEP 3 — REVIEW */}
              <div style={{ width: `${100 / STEPS.length}%`, paddingLeft: isDesktop ? T.spacing[48] : 0, boxSizing: 'border-box' }}>
                <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[48], fontWeight: T.typography.weight.regular }}>
                  Review & Confirm
                </h2>
                <div style={{ backgroundColor: T.colors.white, padding: T.spacing[32], border: '1px solid #E8E5E0', marginBottom: T.spacing[32] }}>
                  <p style={{ fontSize: '10px', letterSpacing: T.typography.tracking.widest, fontWeight: T.typography.weight.bold, textTransform: 'uppercase', color: T.colors.mist, marginBottom: T.spacing[16] }}>
                    Shipping To
                  </p>
                  <p style={{ fontSize: T.typography.size.sm, color: T.colors.obs, margin: 0, lineHeight: T.typography.lineHeight.relaxed }}>
                    {shipping.firstName} {shipping.lastName}<br />
                    {shipping.address}<br />
                    {shipping.city}, {shipping.zip}
                  </p>
                </div>
                <p style={{ fontSize: T.typography.size.xs, color: T.colors.mist, marginBottom: T.spacing[48], lineHeight: T.typography.lineHeight.relaxed }}>
                  By placing your order you agree to our Terms of Service and Privacy Policy.
                </p>
                <div style={{ display: 'flex', gap: T.spacing[16] }}>
                  <Button variant="ghost" onClick={() => setCurrentStep(1)}>← Back</Button>
                  <Button
                    size="lg" style={{ flex: 1 }}
                    onClick={handlePay}
                    loading={loading}
                    disabled={loading}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '6px', verticalAlign: 'middle' }}>
                      <rect x="3" y="11" width="18" height="11" rx="0" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Pay ${totalWithShipping.toFixed(2)}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* ORDER SUMMARY PANEL */}
          <div style={{ height: 'fit-content', position: isDesktop ? 'sticky' : 'static', top: '96px', backgroundColor: T.colors.white, border: '1px solid #E8E5E0', padding: T.spacing[32] }}>
            <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.lg, marginBottom: T.spacing[32], fontWeight: T.typography.weight.regular }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[12], borderBottom: '1px solid #E8E5E0', paddingBottom: T.spacing[24], marginBottom: T.spacing[24] }}>
              {cart.map(item => (
                <div key={`${item._id}-${item.size}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.xs }}>
                  <span style={{ color: T.colors.mist }}>{item.qty}× {item.name}</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            {[
              { label: 'Subtotal', value: `$${cartTotal.toFixed(2)}` },
              { label: 'Shipping', value: cartTotal > 500 ? 'Free' : '$25.00' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.sm, marginBottom: T.spacing[8] }}>
                <span style={{ color: T.colors.mist }}>{label}</span>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>{value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: T.typography.size.md, fontWeight: T.typography.weight.semibold, marginTop: T.spacing[16], paddingTop: T.spacing[16], borderTop: '1px solid #E8E5E0' }}>
              <span>Total</span>
              <span style={{ fontVariantNumeric: 'tabular-nums' }}>${totalWithShipping.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
