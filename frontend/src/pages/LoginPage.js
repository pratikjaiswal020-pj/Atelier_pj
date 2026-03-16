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
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr',
    minHeight: '100vh',
    backgroundColor: T.colors.chalk,
  };

  const imageSectionStyle = {
    display: isMobile ? 'none' : 'block',
    position: 'relative',
    height: '100%',
    overflow: 'hidden',
  };

  const formSectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: isMobile ? T.spacing[48] : '0 128px',
  };

  return (
    <div style={containerStyle}>
      {/* LEFT: EDITORIAL IMAGE */}
      <div style={imageSectionStyle}>
        <img 
          src="https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&w=1200&q=80" 
          alt="Editorial" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ 
          position: 'absolute', 
          bottom: T.spacing[64], 
          left: T.spacing[64], 
          color: T.colors.white,
          maxWidth: '300px'
        }}>
          <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['2xl'], marginBottom: T.spacing[16], fontWeight: '400' }}>
            Atelier Membership
          </h2>
          <p style={{ fontSize: T.typography.size.sm, opacity: 0.8, lineHeight: 1.6 }}>
            Access exclusive collections and personalized recommendations.
          </p>
        </div>
      </div>

      {/* RIGHT: FORM */}
      <div style={formSectionStyle}>
        <div style={{ maxWidth: '400px', width: '100%' }}>
          <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], marginBottom: T.spacing[8], fontWeight: '400' }}>Welcome</h1>
          <p style={{ color: T.colors.mist, marginBottom: T.spacing[64], fontSize: T.typography.size.sm }}>Please enter your details to sign in.</p>

          <form onSubmit={handleLogin}>
            <Input 
              label="EMAIL ADDRESS" 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required
            />
            <div style={{ position: 'relative' }}>
              <Input 
                label="PASSWORD" 
                type={showPassword ? 'text' : 'password'} 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ 
                  position: 'absolute', 
                  right: 0, 
                  top: '14px', 
                  background: 'none', 
                  border: 'none', 
                  fontSize: '10px', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.1em', 
                  cursor: 'pointer',
                  color: T.colors.mist 
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: T.spacing[32], marginTop: -T.spacing[12] }}>
              <Link to="/forgot-password" style={{ fontSize: '11px', color: T.colors.mist, textDecoration: 'underline' }}>Forgot Password?</Link>
            </div>

            <Button 
              variant="primary" 
              size="lg" 
              type="submit" 
              style={{ width: '100%', marginBottom: T.spacing[24] }}
              disabled={loading}
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </Button>
          </form>

          <Button 
            variant="ghost" 
            style={{ width: '100%', border: '1px solid #EEE', textDecoration: 'none' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              SIGN IN WITH GOOGLE
            </div>
          </Button>

          <p style={{ marginTop: T.spacing[48], fontSize: T.typography.size.sm, textAlign: 'center', color: T.colors.mist }}>
            Don't have an account? <Link to="/register" style={{ color: T.colors.obs, fontWeight: '600', textDecoration: 'none' }}>Join Us</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
