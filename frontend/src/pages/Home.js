import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { T } from '../styles/tokens';
import { useBreakpoints } from '../hooks/useMediaQuery';
import useScrollPosition from '../hooks/useScrollPosition';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import Input from '../components/ui/Input';

import { productsAPI } from '../api';

const ProductCard = lazy(() => import('../components/ProductCard'));

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80',
    title: 'Considered Essentials',
    subtitle: 'The Spring Collection 2026',
    cta: 'Explore Collection'
  },
  {
    image: 'https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&w=1920&q=80',
    title: 'Timeless Silhouettes',
    subtitle: 'Crafted for longevity and ease',
    cta: 'Shop Apparel'
  }
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollY = useScrollPosition();
  const { isMobile } = useBreakpoints();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getImageUrl = (img) => {
    if (!img) return 'https://via.placeholder.com/600x800';
    if (typeof img !== 'string') return 'https://via.placeholder.com/600x800';
    if (img.startsWith('http')) return img;
    return `https://qcjxlahbckmnjkfemdma.supabase.co/storage/v1/object/public/products/${img}`;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setLoading(true);
    productsAPI.featured()
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching featured products:', err);
        setLoading(false);
      });
  }, []);

  const heroStyle = {
    position: 'relative',
    height: '100vh',
    width: '100vw',
    backgroundColor: T.colors.obs,
    overflow: 'hidden',
  };

  const slideStyle = (index) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: activeSlide === index ? 1 : 0,
    transition: 'opacity 1s ease-in-out',
    display: 'flex',
    alignItems: 'center',
    justifyContent: isMobile ? 'center' : 'flex-start',
    padding: isMobile ? '0' : `0 ${T.spacing[128]}`,
  });

  const kenBurnsStyle = (index) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: `url(${HERO_SLIDES[index].image})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transform: activeSlide === index ? 'scale(1.08)' : 'scale(1)',
    transition: activeSlide === index ? 'transform 6000ms linear' : 'none',
    opacity: 0.6,
    zIndex: -1,
  });

  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.5}px)`,
  };

  const StaggeredText = ({ text }) => {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3em' }}>
        {text.split(' ').map((word, i) => (
          <span key={i} style={{ 
            display: 'block',
            animation: `slideUp 800ms ${i * 80}ms cubic-bezier(0.16, 1, 0.3, 1) forwards`,
            opacity: 0,
            transform: 'translateY(20px)'
          }}>
            {word}
          </span>
        ))}
        <style>
          {`
            @keyframes slideUp {
              to { opacity: 1; transform: translateY(0); }
            }
          `}
        </style>
      </div>
    );
  };

  return (
    <div style={{ backgroundColor: T.colors.chalk, minHeight: '100vh', overflowX: 'hidden' }}>
      {/* HERO SECTION */}
      <section style={heroStyle}>
        {HERO_SLIDES.map((slide, index) => (
          <div key={index} style={slideStyle(index)}>
            <div style={{ ...kenBurnsStyle(index), ...parallaxStyle }} />
            <div style={{ 
              maxWidth: '800px', 
              color: T.colors.white, 
              textAlign: isMobile ? 'center' : 'left',
              padding: isMobile ? T.spacing[32] : 0,
              zIndex: 1,
              marginTop: isMobile ? '40%' : '0'
            }}>
              <p style={{ 
                fontSize: T.typography.size.xs, 
                textTransform: 'uppercase', 
                letterSpacing: '0.3em', 
                marginBottom: T.spacing[16],
                opacity: 0.8
              }}>
                {slide.subtitle}
              </p>
              <h1 style={{ 
                fontFamily: T.typography.fonts.heading, 
                fontSize: isMobile ? '48px' : '96px', 
                lineHeight: 1, 
                marginBottom: T.spacing[48],
                fontWeight: '400'
              }}>
                {activeSlide === index && <StaggeredText text={slide.title} />}
              </h1>
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/shop')}
                style={{ opacity: activeSlide === index ? 1 : 0, transition: 'opacity 1s 600ms', backgroundColor: T.colors.white }}
              >
                {slide.cta}
              </Button>
            </div>
          </div>
        ))}

        {/* PROGRESS BAR */}
        <div style={{ 
          position: 'absolute', 
          bottom: T.spacing[64], 
          left: isMobile ? T.spacing[32] : T.spacing[128], 
          width: isMobile ? 'calc(100% - 64px)' : '300px', 
          height: '1px', 
          backgroundColor: 'rgba(255,255,255,0.2)' 
        }}>
          <div key={activeSlide} style={{ 
            height: '100%', 
            backgroundColor: T.colors.white, 
            animation: 'fill 6000ms linear forwards' 
          }} />
        </div>
        <style>
          {`
            @keyframes fill {
              from { width: 0; }
              to { width: 100%; }
            }
          `}
        </style>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{ padding: `${T.spacing[128]} ${isMobile ? T.spacing[32] : T.spacing[64]}` }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'baseline', 
          marginBottom: T.spacing[64],
          borderBottom: '1px solid #EEE',
          paddingBottom: T.spacing[24]
        }}>
          <h2 style={{ fontFamily: T.typography.fonts.heading, fontSize: T.typography.size['3xl'] }}>The Curated Edit</h2>
          <Link to="/shop" style={{ textDecoration: 'none', color: T.colors.obs, fontSize: T.typography.size.xs, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.1em' }}>View All →</Link>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)', 
          gap: T.spacing[32] 
        }}>
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i}>
                <Skeleton height="400px" style={{ marginBottom: T.spacing[16] }} />
                <Skeleton width="60%" style={{ marginBottom: T.spacing[8] }} />
                <Skeleton width="40%" />
              </div>
            ))
          ) : (
            <Suspense fallback={<div>Loading...</div>}>
              {products.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </Suspense>
          )}
        </div>
      </section>

      {/* EDITORIAL SECTION */}
      <section style={{ 
        display: isMobile ? 'block' : 'grid',
        gridTemplateColumns: '1fr 1fr',
        height: isMobile ? 'auto' : '80vh',
        backgroundColor: T.colors.obs,
        color: T.colors.white
      }}>
        <div style={{ padding: T.spacing[96], display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ fontFamily: T.typography.fonts.heading, fontSize: '48px', marginBottom: T.spacing[32], fontWeight: '400' }}>The Art of Slow Fashion</h3>
          <p style={{ fontSize: T.typography.size.md, lineHeight: 1.8, marginBottom: T.spacing[48], color: T.colors.mist }}>
            Every piece in our collection is thoughtfully sourced and crafted to endure. We believe in quality over quantity, and the quiet luxury of well-made essentials.
          </p>
          <Button variant="ghost" style={{ color: T.colors.white, alignSelf: 'flex-start' }}>Read the Manifesto</Button>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=80" 
            alt="Editorial"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
