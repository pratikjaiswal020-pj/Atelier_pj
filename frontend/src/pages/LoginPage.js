import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useAuth } from '../context/AuthContext';
import { useBreakpoints } from '../hooks/useMediaQuery';
import useToast from '../hooks/useToast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { signIn } = useAuth();
  const { isMobile } = useBreakpoints();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await signIn({ email, password });
      if (error) throw error;
      addToast('Welcome back', 'success');
      navigate('/');
    } catch (err) {
      addToast(err.message || 'Sign in failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1.1fr',
      minHeight: '100vh',
    }}>

      {/* LEFT — EDITORIAL IMAGE */}
      {!isMobile && (
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&w=1200&q=80"
            alt="Atelier Editorial"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          {/* Gradient overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.1) 60%)',
          }} />
          <div style={{ position: 'absolute', bottom: '10%', left: '10%', color: T.colors.white, maxWidth: '320px' }}>
            <p style={{ fontSize: '10px', letterSpacing: T.typography.tracking.ultra, textTransform: 'uppercase', opacity: 0.6, marginBottom: T.spacing[16] }}>
              Atelier Membership
            </p>
            <h2 style={{
              fontFamily: T.typography.fonts.heading,
              fontSize: T.typography.size['3xl'],
              fontWeight: T.typography.weight.regular,
              marginBottom: T.spacing[16],
              lineHeight: T.typography.lineHeight.snug,
            }}>
              Access the<br />full edit
            </h2>
            <p style={{ fontSize: T.typography.size.sm, opacity: 0.75, lineHeight: T.typography.lineHeight.relaxed }}>
              Exclusive collections, early access, and personalised recommendations.
            </p>
          </div>
        </div>
      )}

      {/* RIGHT — FORM */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isMobile ? `${T.spacing[96]} ${T.spacing[32]}` : '0 80px',
        backgroundColor: T.colors.chalk,
      }}>
        <div style={{ maxWidth: '380px', width: '100%', margin: '0 auto' }}>

          {/* Logo (visible on mobile) */}
          {isMobile && (
            <Link to="/" style={{ display: 'block', textDecoration: 'none', color: T.colors.obs, fontFamily: T.typography.fonts.heading, fontSize: '20px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: T.typography.weight.bold, marginBottom: T.spacing[64] }}>
              Atelier
            </Link>
          )}

          <h1 style={{
            fontFamily: T.typography.fonts.heading,
            fontSize: T.typography.size['3xl'],
            marginBottom: T.spacing[8],
            fontWeight: T.typography.weight.regular,
          }}>
            Welcome back
          </h1>
          <p style={{ color: T.colors.mist, marginBottom: T.spacing[64], fontSize: T.typography.size.sm, lineHeight: T.typography.lineHeight.relaxed }}>
            Sign in to your account to continue.
          </p>

          <form onSubmit={handleLogin}>
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div style={{ position: 'relative' }}>
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                inputStyle={{ paddingRight: '50px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '8px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: T.typography.tracking.wider,
                  color: T.colors.mist,
                  fontFamily: T.typography.fonts.body,
                  fontWeight: T.typography.weight.semibold,
                  transition: 'color 150ms ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = T.colors.obs}
                onMouseLeave={(e) => e.currentTarget.style.color = T.colors.mist}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: T.spacing[32], marginTop: `-${T.spacing[12]}` }}>
              <Link to="/forgot-password" style={{ fontSize: '11px', color: T.colors.mist, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                Forgot password?
              </Link>
            </div>

            <Button
              variant="primary"
              size="lg"
              type="submit"
              loading={loading}
              disabled={loading}
              style={{ width: '100%', marginBottom: T.spacing[16] }}
            >
              {loading ? '' : 'Sign In'}
            </Button>
          </form>

          {/* DIVIDER */}
          <div style={{ display: 'flex', alignItems: 'center', gap: T.spacing[16], margin: `${T.spacing[16]} 0` }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#E2DFD8' }} />
            <span style={{ fontSize: '10px', color: T.colors.mist, letterSpacing: T.typography.tracking.wider, textTransform: 'uppercase' }}>or</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#E2DFD8' }} />
          </div>

          {/* GOOGLE BUTTON */}
          <button
            type="button"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: T.spacing[12],
              border: '1px solid #E2DFD8',
              backgroundColor: T.colors.white,
              padding: '14px 28px',
              cursor: 'pointer',
              fontSize: T.typography.size.xs,
              fontWeight: T.typography.weight.semibold,
              fontFamily: T.typography.fonts.body,
              letterSpacing: T.typography.tracking.widest,
              textTransform: 'uppercase',
              color: T.colors.obs,
              transition: 'border-color 150ms ease, background-color 150ms ease',
              marginBottom: T.spacing[48],
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.colors.obs; e.currentTarget.style.backgroundColor = T.colors.chalk; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E2DFD8'; e.currentTarget.style.backgroundColor = T.colors.white; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <p style={{ textAlign: 'center', fontSize: T.typography.size.sm, color: T.colors.mist }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: T.colors.obs, fontWeight: T.typography.weight.semibold, textDecoration: 'none', borderBottom: `1px solid ${T.colors.obs}`, paddingBottom: '1px' }}>
              Join us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
