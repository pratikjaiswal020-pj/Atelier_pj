import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useAuth } from '../context/AuthContext';
import { useBreakpoints } from '../hooks/useMediaQuery';
import useToast from '../hooks/useToast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  
  const { signUp } = useAuth();
  const { isMobile } = useBreakpoints();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await signUp({ 
        email: formData.email, 
        password: formData.password,
        options: { data: { first_name: formData.firstName, last_name: formData.lastName } }
      });
      if (error) throw error;
      addToast('Account created. Please verify your email.', 'success');
      navigate('/login');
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
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80" 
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
            The Atelier Experience
          </h2>
          <p style={{ fontSize: T.typography.size.sm, opacity: 0.8, lineHeight: 1.6 }}>
            Join our community of considered living.
          </p>
        </div>
      </div>

      {/* RIGHT: FORM */}
      <div style={formSectionStyle}>
        <div style={{ maxWidth: '400px', width: '100%' }}>
          <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], marginBottom: T.spacing[8], fontWeight: '400' }}>Join Us</h1>
          <p style={{ color: T.colors.mist, marginBottom: T.spacing[64], fontSize: T.typography.size.sm }}>Create an account to begin your journey.</p>

          <form onSubmit={handleRegister}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: T.spacing[24] }}>
              <Input label="FIRST NAME" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} required />
              <Input label="LAST NAME" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} required />
            </div>
            <Input label="EMAIL ADDRESS" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            <Input label="PASSWORD" type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />

            <Button 
              variant="primary" 
              size="lg" 
              type="submit" 
              style={{ width: '100%', marginTop: T.spacing[24] }}
              disabled={loading}
            >
              {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
            </Button>
          </form>

          <p style={{ marginTop: T.spacing[48], fontSize: T.typography.size.sm, textAlign: 'center', color: T.colors.mist }}>
            Already have an account? <Link to="/login" style={{ color: T.colors.obs, fontWeight: '600', textDecoration: 'none' }}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
