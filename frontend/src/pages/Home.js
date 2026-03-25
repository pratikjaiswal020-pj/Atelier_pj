import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useBreakpoints } from '../hooks/useMediaQuery';
import useScrollPosition from '../hooks/useScrollPosition';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import { productsAPI } from '../api';

const ProductCard = lazy(() => import('../components/ProductCard'));

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80',
    title: 'Considered Essentials',
    subtitle: 'The Spring Collection 2026',
    cta: 'Explore Collection',
  },
  {
    image: 'https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&w=1920&q=80',
    title: 'Timeless Silhouettes',
    subtitle: 'Crafted for longevity and ease',
    cta: 'Shop Apparel',
  },
];

const StaggeredText = ({ text }) => (
  <span style={{ display: 'flex', flexWrap: 'wrap', columnGap: '0.3em' }}>
    {text.split(' ').map((word, i) => (
      <span
        key={`${word}-${i}`}
        style={{
          display: 'inline-block',
          opacity: 0,
          transform: 'translateY(28px)',
          animation: `wordUp 700ms ${i * 80}ms cubic-bezier(0.16, 1, 0.3, 1) forwards`,
        }}
      >
        {word}
      </span>
    ))}
  </span>
);

const EDITORIAL_GRID = [
  { href: '/shop/apparel',      label: 'Apparel',     img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80' },
  { href: '/shop/accessories',  label: 'Accessories', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80' },
  { href: '/shop/lifestyle',    label: 'Lifestyle',   img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80' },
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollY = useScrollPosition();
  const { isMobile } = useBreakpoints();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setActiveSlide(prev => (prev + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setLoading(true);
    productsAPI.featured()
      .then(res => { setProducts(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ backgroundColor: T.colors.chalk, minHeight: '100vh', overflowX: 'hidden' }}>
      <style>{`
        @keyframes wordUp { to { opacity:1; transform: translateY(0); } }
        @keyframes kenBurns { from { transform: scale(1); } to { transform: scale(1.06); } }
        @keyframes progressFill { from { width: 0%; } to { width: 100%; } }
        @keyframes catHover { from { transform: scale(1); } to { transform: scale(1.04); } }
      `}</style>

      {/* ─── HERO ─── */}
      <section style={{ position: 'relative', height: '100vh', width: '100vw', overflow: 'hidden', backgroundColor: T.colors.obs }}>
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            style={{
              position: 'absolute', inset: 0,
              opacity: activeSlide === index ? 1 : 0,
              transition: 'opacity 1200ms ease-in-out',
              pointerEvents: activeSlide === index ? 'auto' : 'none',
            }}
          >
            {/* Ken Burns image */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: `translateY(${scrollY * 0.4}px)`,
              willChange: 'transform',
              animation: activeSlide === index ? 'kenBurns 7000ms linear forwards' : 'none',
              opacity: 0.55,
            }} />

            {/* TEXT */}
            <div style={{
              position: 'absolute',
              bottom: isMobile ? T.spacing[96] : '18%',
              left: isMobile ? T.spacing[32] : T.spacing[128],
              right: isMobile ? T.spacing[32] : 'auto',
              color: T.colors.white,
              maxWidth: '700px',
              zIndex: 1,
            }}>
              <p style={{
                fontSize: T.typography.size.xs,
                textTransform: 'uppercase',
                letterSpacing: T.typography.tracking.ultra,
                marginBottom: T.spacing[16],
                opacity: 0.7,
              }}>
                {slide.subtitle}
              </p>
              <h1 style={{
                fontFamily: T.typography.fonts.heading,
                fontSize: isMobile ? '3rem' : '5.5rem',
                lineHeight: T.typography.lineHeight.tight,
                marginBottom: T.spacing[48],
                fontWeight: T.typography.weight.regular,
                margin: `0 0 ${T.spacing[48]} 0`,
              }}>
                {activeSlide === index ? <StaggeredText text={slide.title} /> : slide.title}
              </h1>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/shop')}
                style={{
                  opacity: activeSlide === index ? 1 : 0,
                  transition: 'opacity 800ms 600ms ease',
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  color: T.colors.white,
                  border: '1px solid rgba(255,255,255,0.5)',
                  backdropFilter: 'blur(4px)',
                }}
              >
                {slide.cta}
              </Button>
            </div>
          </div>
        ))}

        {/* PROGRESS BAR */}
        <div style={{
          position: 'absolute',
          bottom: T.spacing[48],
          left: isMobile ? T.spacing[32] : T.spacing[128],
          width: isMobile ? 'calc(100% - 64px)' : '280px',
          height: '1px',
          backgroundColor: 'rgba(255,255,255,0.2)',
          zIndex: 2,
        }}>
          <div
            key={activeSlide}
            style={{
              height: '100%',
              backgroundColor: T.colors.white,
              animation: 'progressFill 6000ms linear forwards',
            }}
          />
        </div>

        {/* SLIDE DOTS */}
        <div style={{ position: 'absolute', bottom: T.spacing[48], right: T.spacing[64], display: 'flex', gap: T.spacing[8], zIndex: 2 }}>
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              aria-label={`Slide ${i + 1}`}
              style={{
                background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
              }}
            >
              <span style={{
                display: 'block',
                width: i === activeSlide ? '24px' : '8px',
                height: '1px',
                backgroundColor: T.colors.white,
                opacity: i === activeSlide ? 1 : 0.4,
                transition: 'width 300ms ease, opacity 300ms ease',
              }} />
            </button>
          ))}
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div style={{ backgroundColor: T.colors.obs, overflow: 'hidden', padding: `${T.spacing[16]} 0` }}>
        <div style={{ display: 'flex', gap: T.spacing[64], animation: 'marquee 20s linear infinite', whiteSpace: 'nowrap' }}>
          {Array(6).fill(['Free Returns · ', 'Complimentary Gift Wrapping · ', 'Secure Payments · ', 'Worldwide Shipping · ']).flat().map((text, i) => (
            <span key={i} style={{ color: T.colors.sand, fontSize: T.typography.size.xs, letterSpacing: T.typography.tracking.widest, textTransform: 'uppercase' }}>{text}</span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section style={{ padding: `${T.spacing[128]} ${isMobile ? T.spacing[32] : T.spacing[64]}` }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: T.spacing[64],
          borderBottom: '1px solid #E8E5E0',
          paddingBottom: T.spacing[24],
        }}>
          <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'], fontWeight: T.typography.weight.regular, margin: 0 }}>
            The Curated Edit
          </h2>
          <Link to="/shop" style={{
            textDecoration: 'none', color: T.colors.obs,
            fontSize: T.typography.size.xs, fontWeight: T.typography.weight.semibold,
            textTransform: 'uppercase', letterSpacing: T.typography.tracking.widest,
          }}>
            View All →
          </Link>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
          gap: T.spacing[32],
        }}>
          {loading ? (
            [0,1,2,3].map(i => (
              <div key={i}>
                <Skeleton height="400px" style={{ marginBottom: T.spacing[16] }} />
                <Skeleton width="70%" style={{ marginBottom: T.spacing[8] }} />
                <Skeleton width="40%" />
              </div>
            ))
          ) : (
            <Suspense fallback={null}>
              {products.slice(0, 4).map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </Suspense>
          )}
        </div>
      </section>

      {/* ─── EDITORIAL CATEGORIES ─── */}
      <section style={{ padding: `0 ${isMobile ? T.spacing[32] : T.spacing[64]}`, paddingBottom: T.spacing[128] }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: T.spacing[16] }}>
          {EDITORIAL_GRID.map(({ href, label, img }) => (
            <Link
              key={href}
              to={href}
              style={{ textDecoration: 'none', color: T.colors.white, position: 'relative', overflow: 'hidden', display: 'block', aspectRatio: '3/4' }}
              onMouseEnter={(e) => { e.currentTarget.querySelector('img').style.transform = 'scale(1.06)'; }}
              onMouseLeave={(e) => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}
            >
              <img src={img} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 800ms cubic-bezier(0.16, 1, 0.3, 1)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
              <div style={{ position: 'absolute', bottom: T.spacing[32], left: T.spacing[32] }}>
                <p style={{ fontSize: '10px', letterSpacing: T.typography.tracking.ultra, opacity: 0.7, marginBottom: '6px', textTransform: 'uppercase' }}>Shop</p>
                <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size.xl, fontWeight: T.typography.weight.regular, margin: 0 }}>{label}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── MANIFESTO ─── */}
      <section style={{
        display: isMobile ? 'flex' : 'grid',
        flexDirection: 'column',
        gridTemplateColumns: '1fr 1fr',
        minHeight: isMobile ? 'auto' : '70vh',
        backgroundColor: T.colors.obs,
        color: T.colors.white,
      }}>
        <div style={{ padding: isMobile ? T.spacing[64] : T.spacing[96], display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <p style={{ fontSize: '10px', letterSpacing: T.typography.tracking.ultra, color: T.colors.sand, textTransform: 'uppercase', marginBottom: T.spacing[24] }}>
            Our Philosophy
          </p>
          <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: isMobile ? T.typography.size['3xl'] : '3rem', marginBottom: T.spacing[32], fontWeight: T.typography.weight.regular, lineHeight: T.typography.lineHeight.snug }}>
            The Art of<br />Slow Fashion
          </h3>
          <p style={{ fontSize: T.typography.size.md, lineHeight: T.typography.lineHeight.relaxed, marginBottom: T.spacing[48], color: T.colors.mist, maxWidth: '440px' }}>
            Every piece in our collection is thoughtfully sourced and crafted to endure. We believe in quality over quantity, and the quiet luxury of well-made essentials.
          </p>
          <Button variant="ghost" style={{ color: T.colors.white, border: `1px solid rgba(255,255,255,0.3)`, alignSelf: 'flex-start', backdropFilter: 'blur(4px)' }}>
            Read our Manifesto
          </Button>
        </div>
        <div style={{ overflow: 'hidden', minHeight: isMobile ? '300px' : 'auto' }}>
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=80"
            alt="Atelier editorial"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
