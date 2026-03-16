import React, { useEffect, useState } from 'react';
import { T } from '../../styles/tokens';
import useToast from '../../hooks/useToast';

const Toast = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div style={{
      position: 'fixed',
      bottom: T.spacing[32],
      right: T.spacing[32],
      zIndex: T.zIndex.toast,
      display: 'flex',
      flexDirection: 'column',
      gap: T.spacing[12],
    }}>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={() => removeToast(toast.id)} />
      ))}
    </div>
  );
};

const ToastItem = ({ toast, onRemove }) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => Math.max(0, prev - (100 / (toast.duration / 10))));
    }, 10);

    return () => clearInterval(timer);
  }, [toast.duration]);

  const itemStyle = {
    backgroundColor: T.colors.obs,
    color: T.colors.white,
    padding: `${T.spacing[16]} ${T.spacing[24]}`,
    fontFamily: T.typography.fonts.body,
    fontSize: T.typography.size.sm,
    letterSpacing: '0.05em',
    display: 'flex',
    flexDirection: 'column',
    minWidth: '240px',
    boxShadow: T.shadows.overlay,
    animation: 'toastSlideIn 400ms cubic-bezier(0.16, 1, 0.3, 1)',
    position: 'relative',
  };

  const progressBarStyle = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: '2px',
    backgroundColor: T.colors.sand,
    width: `${progress}%`,
    transition: 'width 10ms linear',
  };

  return (
    <div style={itemStyle}>
      <style>
        {`
          @keyframes toastSlideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `}
      </style>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{toast.message}</span>
        <button 
          onClick={onRemove}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: T.colors.white, 
            cursor: 'pointer',
            padding: 0,
            opacity: 0.6
          }}
        >
          ✕
        </button>
      </div>
      <div style={progressBarStyle} />
    </div>
  );
};

export default Toast;
