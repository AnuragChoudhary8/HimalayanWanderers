import React from 'react';
import { Link } from 'react-router-dom';
import { Trek } from '../../api/treks';

interface TrekCardProps {
  trek: Trek;
}

const TrekCard: React.FC<TrekCardProps> = ({ trek }) => {
  return (
    <Link to={`/treks/${trek.slug}`} className="trek-card" style={cardStyle}>
      <div className="trek-img-wrapper" style={imgWrapperStyle}>
        <img src={trek.images[0]} alt={trek.name} style={imgStyle} />
        <div className="trek-card-overlay" style={overlayStyle}>
          <span style={locationStyle}>{trek.location}</span>
        </div>
      </div>
      <div className="trek-card-content" style={contentStyle}>
        <div style={headerStyle}>
          <h3 style={nameStyle}>{trek.name}</h3>
          <span style={priceStyle}>${trek.price}</span>
        </div>
        <div style={footerStyle}>
          <span style={metaStyle}>{trek.duration}</span>
          <span style={metaStyle}>{trek.difficulty}</span>
        </div>
      </div>
    </Link>
  );
};

const cardStyle: React.CSSProperties = {
  display: 'block',
  textDecoration: 'none',
  color: 'inherit',
  backgroundColor: 'var(--bg-color)',
  border: '1px solid var(--border-color)',
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'transform 0.4s var(--transition), box-shadow 0.4s var(--transition)',
  marginBottom: '30px',
};

const imgWrapperStyle: React.CSSProperties = {
  position: 'relative',
  aspectRatio: '16/10',
  overflow: 'hidden',
};

const imgStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.6s var(--transition)',
};

const overlayStyle: React.CSSProperties = {
  position: 'absolute',
  top: '15px',
  left: '15px',
  zIndex: 10,
};

const locationStyle: React.CSSProperties = {
  fontSize: '0.7rem',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  backgroundColor: 'rgba(0,0,0,0.6)',
  color: 'white',
  padding: '4px 10px',
  borderRadius: '4px',
  backdropFilter: 'blur(4px)',
};

const contentStyle: React.CSSProperties = {
  padding: '24px',
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  marginBottom: '12px',
};

const nameStyle: React.CSSProperties = {
  fontSize: '1.25rem',
  fontFamily: 'var(--font-display)',
  fontWeight: 500,
};

const priceStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  color: 'var(--aurum-gold)',
  fontWeight: 600,
};

const footerStyle: React.CSSProperties = {
  display: 'flex',
  gap: '15px',
  opacity: 0.5,
};

const metaStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

export default TrekCard;
