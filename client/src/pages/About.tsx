import React from 'react';

const About: React.FC = () => {
  return (
    <main style={mainStyle}>
      <header style={headerStyle}>
        <div style={containerStyle}>
          <span style={eyebrowStyle}>Since 2026</span>
          <h1 style={titleStyle}>Our Heritage</h1>
        </div>
      </header>

      <section style={contentSectionStyle}>
        <div style={containerStyle}>
          <div style={gridStyle}>
             <div style={textBlockStyle}>
                <h2 style={headingStyle}>A Vision of Adventure</h2>
                <p style={pStyle}>
                   Aurum | Himalayan Wanderers was born from a desire to merge the raw, untamed spirit of high-altitude exploration 
                   with the refined comforts of modern luxury. We believe that the most profound journeys happen where the earth meets the sky.
                </p>
                <p style={pStyle}>
                   Our teams are composed of IFMGA certified professionals, local experts, and adventure designers who ensure every 
                   step you take is both safe and significant.
                </p>
             </div>
             <div>
                <img src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200" alt="Mountain Heritage" style={imgStyle} />
             </div>
          </div>
        </div>
      </section>

      <section style={statsSectionStyle}>
         <div style={containerStyle}>
            <div style={statsGridStyle}>
               <div style={statItemStyle}>
                  <span style={statNumStyle}>150+</span>
                  <p style={statLabelStyle}>Private Expeditions</p>
               </div>
               <div style={statItemStyle}>
                  <span style={statNumStyle}>08</span>
                  <p style={statLabelStyle}>Restricted Peaks Managed</p>
               </div>
               <div style={statItemStyle}>
                  <span style={statNumStyle}>10k+</span>
                  <p style={statLabelStyle}>Adventuring Wanderers</p>
               </div>
            </div>
         </div>
      </section>
    </main>
  );
};

const mainStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-color)',
};

const headerStyle: React.CSSProperties = {
  padding: '200px 0 100px 0',
  backgroundColor: 'var(--black)',
  color: 'white',
};

const containerStyle: React.CSSProperties = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '0 4vw',
};

const eyebrowStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.3em',
  color: 'var(--aurum-gold)',
  display: 'block',
  marginBottom: '20px',
};

const titleStyle: React.CSSProperties = {
  fontSize: 'clamp(3rem, 7vw, 6rem)',
  lineHeight: 1,
  fontWeight: 400,
};

const contentSectionStyle: React.CSSProperties = {
  padding: '120px 0',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '80px',
  alignItems: 'center',
};

const textBlockStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '30px',
};

const headingStyle: React.CSSProperties = {
  fontSize: '2rem',
  fontFamily: 'var(--font-display)',
};

const pStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  lineHeight: 1.8,
  opacity: 0.6,
};

const imgStyle: React.CSSProperties = {
  width: '100%',
  borderRadius: '16px',
};

const statsSectionStyle: React.CSSProperties = {
  padding: '100px 0',
  borderTop: '1px solid var(--border-color)',
};

const statsGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  textAlign: 'center',
};

const statItemStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
};

const statNumStyle: React.CSSProperties = {
  fontSize: '3rem',
  fontWeight: 700,
  color: 'var(--aurum-gold)',
};

const statLabelStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  textTransform: 'uppercase',
  opacity: 0.5,
  letterSpacing: '0.1em',
};

export default About;
