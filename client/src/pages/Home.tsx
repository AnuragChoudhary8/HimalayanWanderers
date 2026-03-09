import React, { useEffect, useState } from 'react';
import Hero from '../components/sections/Hero';
import ZoomMosaic from '../components/sections/ZoomMosaic';
import { Compass, ShieldCheck, Map, Users, ArrowRight } from 'lucide-react';
import { Trek, getFeaturedTreks } from '../api/treks';
import TrekCard from '../components/common/TrekCard';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [featuredTreks, setFeaturedTreks] = useState<Trek[]>([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getFeaturedTreks();
        setFeaturedTreks(data.slice(0, 3)); // Show top 3
      } catch (err) {
        console.error('Failed to fetch featured treks:', err);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <main>
      <Hero />
      
      {/* Heritage Section (Ported from HTML Parallax) */}
      <section style={heritageSectionStyle}>
         <div style={containerStyle}>
            <div style={heritageGridStyle}>
               <div style={heritageTextStyle}>
                  <span style={sectionNumStyle}>01 — EXPERIENCE</span>
                  <h2 style={heritageTitleStyle}>Access the<br /><span style={{ color: 'var(--aurum-gold)' }}>Inaccessible</span></h2>
                  <p style={heritageDescStyle}>
                     Travel should be a deep immersion into the world's most exquisite cultures and landscapes, 
                     curated specifically for your discerning tastes.
                  </p>
                  <Link to="/about" style={heritageBtnStyle}>Discover Our Heritage</Link>
               </div>
               <div style={heritageImgWrapperStyle}>
                  <img src="https://images.unsplash.com/photo-1505506493753-18244f07a10b?q=80&w=1200" alt="Starry Peaks" style={heritageImgStyle} />
                  <div style={watermarkStyle}>HERITAGE</div>
               </div>
            </div>
         </div>
      </section>

      {/* Signature Highlights (New) */}
      <section style={highlightsSectionStyle}>
         <div style={containerStyle}>
            <div style={highlightsHeaderStyle}>
               <h2 style={highlightsTitleStyle}>Signature Highlights</h2>
               <Link to="/treks" style={seeAllLinkStyle}>
                  View All Collections <ArrowRight size={18} />
               </Link>
            </div>
            <div style={highlightsGridStyle}>
               {featuredTreks.length > 0 ? (
                 featuredTreks.map(trek => (
                    <TrekCard key={trek._id} trek={trek} />
                 ))
               ) : (
                 <p style={{ opacity: 0.3 }}>Refining our selection...</p>
               )}
            </div>
         </div>
      </section>

      <ZoomMosaic />

      {/* Features/Values Section */}
      <section style={valuesSectionStyle}>
         <div style={containerStyle}>
            <div style={valuesGridStyle}>
               <div style={valueItemStyle}>
                  <Compass size={32} color="var(--aurum-gold)" />
                  <h3 style={valueTitleStyle}>Bespoke Paths</h3>
                  <p style={valueDescStyle}>Every itinerary is hand-crafted to match your technical skill and aesthetic desires.</p>
               </div>
               <div style={valueItemStyle}>
                  <ShieldCheck size={32} color="var(--aurum-gold)" />
                  <h3 style={valueTitleStyle}>Elite Safety</h3>
                  <p style={valueDescStyle}>Guided by IFMGA certified professionals with decades of high-altitude experience.</p>
               </div>
               <div style={valueItemStyle}>
                  <Map size={32} color="var(--aurum-gold)" />
                  <h3 style={valueTitleStyle}>Hidden Gems</h3>
                  <p style={valueDescStyle}>Access to restricted valleys and private monasteries beyond the reach of standard portals.</p>
               </div>
               <div style={valueItemStyle}>
                  <Users size={32} color="var(--aurum-gold)" />
                  <h3 style={valueTitleStyle}>Artisan Collective</h3>
                  <p style={valueDescStyle}>We partner with local craftspeople to ensure your journey supports the mountain communities.</p>
               </div>
            </div>
         </div>
      </section>
    </main>
  );
};

const heritageSectionStyle: React.CSSProperties = {
  padding: '150px 0',
  backgroundColor: 'var(--bg-color)',
};

const containerStyle: React.CSSProperties = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '0 4vw',
};

const heritageGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '80px',
  alignItems: 'center',
};

const heritageTextStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '30px',
};

const sectionNumStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  letterSpacing: '0.2em',
  opacity: 0.5,
};

const heritageTitleStyle: React.CSSProperties = {
  fontSize: 'clamp(2.5rem, 4vw, 4rem)',
  lineHeight: 1.1,
};

const heritageDescStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  lineHeight: 1.7,
  opacity: 0.6,
  maxWidth: '500px',
};

const heritageBtnStyle: React.CSSProperties = {
  alignSelf: 'flex-start',
  padding: '16px 36px',
  border: '1px solid var(--aurum-gold)',
  color: 'var(--aurum-gold)',
  borderRadius: '40px',
  textTransform: 'uppercase',
  fontSize: '0.8rem',
  letterSpacing: '0.15em',
  fontWeight: 600,
  transition: 'all 0.4s ease',
  textDecoration: 'none',
  display: 'inline-block',
};

const heritageImgWrapperStyle: React.CSSProperties = {
  position: 'relative',
};

const heritageImgStyle: React.CSSProperties = {
  width: '100%',
  borderRadius: '12px',
  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
};

const watermarkStyle: React.CSSProperties = {
  position: 'absolute',
  top: '-40px',
  right: '-20px',
  fontSize: '6rem',
  fontWeight: 900,
  color: 'var(--aurum-gold)',
  opacity: 0.05,
  fontFamily: 'var(--font-display)',
  pointerEvents: 'none',
};

const highlightsSectionStyle: React.CSSProperties = {
  padding: '100px 0',
  backgroundColor: 'var(--bg-color)',
};

const highlightsHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  marginBottom: '60px',
};

const highlightsTitleStyle: React.CSSProperties = {
  fontSize: '3rem',
  fontFamily: 'var(--font-display)',
};

const seeAllLinkStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  fontSize: '0.9rem',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  fontWeight: 600,
  textDecoration: 'none',
  color: 'var(--aurum-gold)',
};

const highlightsGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
  gap: '40px',
};

const valuesSectionStyle: React.CSSProperties = {
  padding: '120px 0',
  backgroundColor: 'var(--black)',
  color: 'white', // Explicit white for dark section
};

const valuesGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '40px',
};

const valueItemStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
};

const valueTitleStyle: React.CSSProperties = {
  fontSize: '1.4rem',
  fontFamily: 'var(--font-display)',
};

const valueDescStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  lineHeight: 1.6,
  opacity: 0.5,
};

export default Home;
