
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useAuth } from '../context/AuthContext';
import { useBreakpoints } from '../hooks/useMediaQuery';
import useToast from '../hooks/useToast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const AccountPage = () => {
  const { user, signOut, updateProfile } = useAuth();
  const { isMobile } = useBreakpoints();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    firstName: user?.user_metadata?.first_name || '',
    lastName: user?.user_metadata?.last_name || '',
    email: user?.email || ''
  });
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await updateProfile({
        data: { first_name: formData.firstName, last_name: formData.lastName }
      });
      if (error) throw error;
      addToast('Profile updated successfully', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    padding: isMobile ? `120px ${T.spacing[32]}` : `${T.spacing[128]} ${T.spacing[64]}`,
    backgroundColor: T.colors.chalk,
    minHeight: '100vh',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], marginBottom: T.spacing[64], fontWeight: '400' }}>My Account</h1>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr', gap: T.spacing[64] }}>

        {/* SIDEBAR NAVIGATION */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: T.spacing[16] }}>
          <Link to="/orders" style={{ textDecoration: 'none', color: T.colors.obs, fontSize: T.typography.size.sm, fontWeight: '600', padding: `${T.spacing[16]} 0`, borderBottom: '1px solid #EEE' }}>Order History</Link>
          <Link to="/account" style={{ textDecoration: 'none', color: T.colors.obs, fontSize: T.typography.size.sm, fontWeight: '600', padding: `${T.spacing[16]} 0`, borderBottom: '1px solid #EEE', opacity: 1 }}>Profile Details</Link>
          <button
            onClick={signOut}
            style={{
              background: 'none',
              border: 'none',
              textAlign: 'left',
              padding: `${T.spacing[24]} 0`,
              color: T.colors.ember,
              cursor: 'pointer',
              fontSize: T.typography.size.xs,
              fontWeight: '700',
              letterSpacing: '0.1em'
            }}
          >
            SIGN OUT
          </button>
        </div>

        {/* PROFILE FORM */}
        <div style={{ backgroundColor: T.colors.white, padding: T.spacing[48], border: '1px solid #EEE' }}>
          <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, marginBottom: T.spacing[32], fontWeight: '400' }}>Personal Information</h2>
          <form onSubmit={handleUpdate}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: T.spacing[24] }}>
              <Input label="FIRST NAME" value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })} />
              <Input label="LAST NAME" value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} />
            </div>
            <Input label="EMAIL ADDRESS" type="email" value={formData.email} disabled style={{ opacity: 0.6 }} />

            <Button
              variant="primary"
              size="lg"
              type="submit"
              style={{ marginTop: T.spacing[32] }}
              disabled={loading}
            >
              {loading ? 'SAVING...' : 'SAVE CHANGES'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
