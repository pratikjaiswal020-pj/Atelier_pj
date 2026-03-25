import React, { useContext, useEffect, useState } from 'react';
import { ToastContext } from '../../hooks/useToast';
import { T } from '../../styles/tokens';

const typeConfig = {
  success: { bg: T.colors.obs, accent: '#4ade80', icon: '✓' },
  error:   { bg: '#180000', accent: T.colors.ember, icon: '✕' },
  info:    { bg: T.colors.obs, accent: T.colors.sand, icon: '·' },
};

const ToastItem = ({ toast, onRemove }) => {
  const [visible, setVisible] = useState(false);
  const config = typeConfig[toast.type] || typeConfig.info;

  useEffect(() => {
    const show = setTimeout(() => setVisible(true), 10);
    const hide = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onRemove(toast.id), 320);
    }, toast.duration - 320);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [toast, onRemove]);

  return (
    <div
      role="alert"
      onClick={() => { setVisible(false); setTimeout(() => onRemove(toast.id), 320); }}
      style={{
        position: 'relative',
        backgroundColor: config.bg,
        color: T.colors.white,
        padding: `14px ${T.spacing[24]}`,
        maxWidth: '340px',
        width: '100%',
        cursor: 'pointer',
        boxShadow: T.shadows.overlay,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        opacity: visible ? 1 : 0,
        transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: T.spacing[12], paddingBottom: T.spacing[4] }}>
        <span style={{
          width: '18px', height: '18px', borderRadius: '50%',
          backgroundColor: config.accent, color: T.colors.obs,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px', fontWeight: T.typography.weight.bold,
          flexShrink: 0,
        }}>{config.icon}</span>
        <p style={{
          margin: 0,
          fontSize: T.typography.size.sm,
          fontFamily: T.typography.fonts.body,
          lineHeight: 1.4,
          color: T.colors.white,
        }}>
          {toast.message}
        </p>
      </div>
      {/* shrinking progress bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0,
        height: '2px',
        backgroundColor: config.accent,
        animation: `toastFill ${toast.duration}ms linear forwards`,
      }} />
      <style>{`
        @keyframes toastFill {
          from { width: 100%; }
          to   { width: 0%; }
        }
      `}</style>
    </div>
  );
};

const Toast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) return null;
  const { toasts, removeToast } = ctx;

  return (
    <div style={{
      position: 'fixed',
      bottom: T.spacing[32],
      right: T.spacing[32],
      zIndex: T.zIndex.toast,
      display: 'flex',
      flexDirection: 'column-reverse',
      gap: T.spacing[8],
      alignItems: 'flex-end',
      pointerEvents: 'none',
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{ pointerEvents: 'auto' }}>
          <ToastItem toast={t} onRemove={removeToast} />
        </div>
      ))}
    </div>
  );
};

export default Toast;
