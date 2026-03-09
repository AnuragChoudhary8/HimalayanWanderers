import React, { useEffect, useState } from 'react';
import { Trek, getTreks } from '../api/treks';
import TrekCard from '../components/common/TrekCard';

const Collections: React.FC = () => {
  const [treks, setTreks] = useState<Trek[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTreks = async () => {
      try {
        const data = await getTreks();
        setTreks(data);
      } catch (err) {
        console.error('Failed to fetch treks:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTreks();
  }, []);

  return (
    <main style={mainStyle}>
      <header style={headerStyle}>
        <div style={containerStyle}>
          <span style={eyebrowStyle}>Adventure Listing</span>
          <h1 style={titleStyle}>The Signature Collections</h1>
          <p style={descStyle}>Discover our curated selection of high-altitude expeditions and cultural immersions.</p>
        </div>
      </header>

      <section style={listingSectionStyle}>
        <div style={containerStyle}>
          {loading ? (
            <div style={statusStyle}>Curating Collections...</div>
          ) : treks.length > 0 ? (
            <div style={gridStyle}>
              {treks.map(trek => (
                <TrekCard key={trek._id} trek={trek} />
              ))}
            </div>
          ) : (
            <div style={statusStyle}>No collections found.</div>
          )}
        </div>
      </section>
    </main>
  );
};

const mainStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-color)',
  minHeight: '100vh',
};

const headerStyle: React.CSSProperties = {
  padding: '180px 0 80px 0',
  borderBottom: '1px solid var(--border-color)',
};

const containerStyle: React.CSSProperties = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '0 4vw',
};

const eyebrowStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  color: 'var(--aurum-gold)',
  display: 'block',
  marginBottom: '15px',
  fontWeight: 600,
};

const titleStyle: React.CSSProperties = {
  fontSize: 'clamp(3rem, 6vw, 5rem)',
  lineHeight: 1,
  marginBottom: '30px',
  fontWeight: 400,
};

const descStyle: React.CSSProperties = {
  maxWidth: '600px',
  fontSize: '1.1rem',
  opacity: 0.6,
  lineHeight: 1.6,
};

const listingSectionStyle: React.CSSProperties = {
  padding: '100px 0',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
  columnGap: '40px',
  rowGap: '60px',
};

const statusStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '100px 0',
  fontSize: '1.2rem',
  opacity: 0.5,
  fontFamily: 'var(--font-display)',
};

export default Collections;
