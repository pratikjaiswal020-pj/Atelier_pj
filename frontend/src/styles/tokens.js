export const T = {
  colors: {
    obs: '#0A0A0A',
    chalk: '#F5F2ED',
    sand: '#E8D5B0',
    ember: '#C84B31',
    mist: '#9B9B9B',
    white: '#FFFFFF',
    black: '#000000',
    success: '#2E7D32', // For success checkmarks
  },
  typography: {
    fonts: {
      heading: "'Georgia', serif",
      body: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    },
    size: {
      xs: '0.75rem',   // 12px
      sm: '0.875rem',  // 14px
      md: '1rem',      // 16px
      lg: '1.125rem',  // 18px
      xl: '1.25rem',   // 20px
      '2xl': '1.5rem', // 24px
      '3xl': '2rem',   // 32px
      '4xl': '2.5rem', // 40px
    },
    lineHeight: {
      tight: 1.2,
      base: 1.5,
      relaxed: 1.7,
    },
  },
  spacing: {
    4: '4px',
    8: '8px',
    12: '12px',
    16: '16px',
    24: '24px',
    32: '32px',
    48: '48px',
    64: '64px',
    96: '96px',
    128: '128px',
  },
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    base: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '400ms cubic-bezier(0.4, 0, 0.2, 1)',
    crawl: '600ms cubic-bezier(0.4, 0, 0.2, 1)',
  },
  shadows: {
    subtle: '0 1px 2px rgba(0, 0, 0, 0.05)',
    card: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    overlay: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    modal: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },
  zIndex: {
    base: 0,
    sticky: 100,
    drawer: 200,
    modal: 300,
    toast: 400,
  },
  borderRadius: {
    none: '0px', // Luxury бренды используют острые углы
  },
};
