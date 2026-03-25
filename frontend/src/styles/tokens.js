export const T = {
  colors: {
    obs: '#0A0A0A',
    chalk: '#F5F2ED',
    sand: '#E8D5B0',
    ember: '#C84B31',
    mist: '#9B9B9B',
    white: '#FFFFFF',
    black: '#000000',
    success: '#2E7D32',
    error: '#C62828',
    info: '#1565C0',
    // Semantic overlays
    overlay: 'rgba(10,10,10,0.6)',
    frostedBg: 'rgba(245, 242, 237, 0.85)',
  },
  typography: {
    fonts: {
      heading: "'Georgia', 'Times New Roman', serif",
      body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    },
    size: {
      xs:   '0.6875rem', // 11px
      sm:   '0.8125rem', // 13px
      md:   '1rem',      // 16px
      lg:   '1.125rem',  // 18px
      xl:   '1.25rem',   // 20px
      '2xl':'1.5rem',    // 24px
      '3xl':'2rem',      // 32px
      '4xl':'3rem',      // 48px
      '5xl':'4rem',      // 64px
    },
    lineHeight: {
      tight: 1.1,
      snug: 1.3,
      base: 1.5,
      relaxed: 1.7,
    },
    weight: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    tracking: {
      tight: '-0.02em',
      base: '0em',
      wide: '0.05em',
      wider: '0.1em',
      widest: '0.2em',
      ultra: '0.3em',
    },
  },
  spacing: {
    0: '0px',
    4: '4px',
    8: '8px',
    12: '12px',
    16: '16px',
    24: '24px',
    32: '32px',
    48: '48px',
    64: '64px',
    80: '80px',
    96: '96px',
    128: '128px',
  },
  transitions: {
    fast:  '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    base:  '250ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow:  '400ms cubic-bezier(0.16, 1, 0.3, 1)',
    crawl: '600ms cubic-bezier(0.16, 1, 0.3, 1)',
    spring: '500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  shadows: {
    none:    'none',
    subtle:  '0 1px 2px rgba(0, 0, 0, 0.04)',
    card:    '0 2px 8px rgba(0, 0, 0, 0.06)',
    hover:   '0 8px 24px rgba(0, 0, 0, 0.1)',
    overlay: '0 12px 32px rgba(0, 0, 0, 0.12)',
    modal:   '0 24px 48px rgba(0, 0, 0, 0.18)',
  },
  zIndex: {
    base: 0,
    raised: 10,
    sticky: 100,
    drawer: 200,
    modal: 300,
    toast: 400,
  },
  borderRadius: {
    none: '0px', // Luxury brands use sharp corners
    sm: '2px',   // Only for internal UI elements if necessary
  },
  maxWidth: {
    container: '1440px',
    prose: '720px',
    narrow: '480px',
  },
};
