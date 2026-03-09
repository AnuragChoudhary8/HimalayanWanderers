import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const AnimatedMarqueeHero: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  
  const images = [
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800",
    "https://images.unsplash.com/photo-1434394354979-a235cd36269d?q=80&w=800",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800"
  ];

  useEffect(() => {
    // Animate content entrance
    const tl = gsap.timeline({ delay: 1 });
    tl.to(".amh-tagline", { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" })
      .to(".amh-title-word", { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)" }, "-=0.6")
      .to(".amh-description", { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6")
      .to(".amh-btn-wrapper", { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6");
  }, []);

  return (
    <section className="animated-marquee-hero" style={sectionStyle}>
      <div className="amh-content" style={contentStyle}>
        <div className="amh-tagline" style={taglineStyle}>
          Join over 10,000 adventurous wanderers
        </div>
        
        <h1 className="amh-title" style={titleStyle}>
          {["Engage", "Your", "Spirit", "with", "Stunning", "Treks"].map((word, i) => (
            <span key={i} className="amh-title-word" style={wordStyle}>
              {word}{' '}
              {(i === 2) && <br/>}
            </span>
          ))}
        </h1>

        <p className="amh-description" style={descStyle}>
          Boost Your Soul with High-Impact Expeditions from our expert climbing guides. 
          Our team is ready to propel your journey forward.
        </p>

        <div className="amh-btn-wrapper" style={btnWrapperStyle}>
          <button className="magnetic-btn interactive" style={btnStyle}>
            Begin Your Voyage
          </button>
        </div>
      </div>

      <div className="amh-marquee-container" style={marqueeContainerStyle}>
        <div className="amh-marquee-track" style={trackStyle}>
          {[...images, ...images].map((src, i) => (
            <div key={i} className="amh-marquee-item" style={itemStyle}>
              <img src={src} alt="Himalayan View" style={imgStyle} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Styles from the refined Hero section
const sectionStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100vh',
  overflow: 'hidden',
  backgroundColor: 'var(--bg-color)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: '0 1rem',
};

const contentStyle: React.CSSProperties = {
  zIndex: 10,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const taglineStyle: React.CSSProperties = {
  marginBottom: '1rem',
  padding: '0.375rem 1rem',
  borderRadius: '9999px',
  border: '1px solid var(--border-color)',
  backgroundColor: 'rgba(212, 175, 55, 0.1)',
  fontSize: '0.875rem',
  fontWeight: 500,
  color: 'var(--aurum-gold)',
  backdropFilter: 'blur(4px)',
  opacity: 0,
  transform: 'translateY(10px)',
};

const titleStyle: React.CSSProperties = {
  fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
  lineHeight: 0.95,
  marginBottom: '1.5rem',
  letterSpacing: '-0.04em',
};

const wordStyle: React.CSSProperties = {
  display: 'inline-block',
  opacity: 0,
  transform: 'translateY(10px)',
};

const descStyle: React.CSSProperties = {
  marginTop: '1.5rem',
  maxWidth: '36rem',
  fontSize: 'clamp(1rem, 2vw, 1.2rem)',
  color: 'var(--text-muted)',
  opacity: 0,
  transform: 'translateY(10px)',
  lineHeight: 1.6,
};

const btnWrapperStyle: React.CSSProperties = {
  marginTop: '3rem',
  opacity: 0,
  transform: 'translateY(10px)',
};

const btnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '16px 40px',
  fontSize: '0.85rem',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  border: '1px solid var(--aurum-gold)',
  color: 'var(--aurum-gold)',
  borderRadius: '40px',
  transition: 'color 0.4s ease',
};

const marqueeContainerStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  width: '100%',
  height: '40%',
  maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
  WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
  pointerEvents: 'none',
  opacity: 0.8,
};

const trackStyle: React.CSSProperties = {
  display: 'flex',
  gap: '1rem',
  width: 'max-content',
  animation: 'marquee 40s linear infinite',
};

const itemStyle: React.CSSProperties = {
  position: 'relative',
  aspectRatio: '3/4',
  height: '12rem',
  flexShrink: 0,
  borderRadius: '1rem',
  overflow: 'hidden',
};

const imgStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

export default AnimatedMarqueeHero;
