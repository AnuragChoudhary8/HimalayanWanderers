import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={gridStyle}>
          <div style={colStyle}>
            <h3 style={titleStyle}>AURUM</h3>
            <p style={textStyle}>Bespoke travel collections for the discerning wanderer.</p>
          </div>
          <div style={colStyle}>
            <h4 style={headingStyle}>Navigation</h4>
            <Link to="/treks" style={footerLinkStyle}>Collections</Link>
            <Link to="/about" style={footerLinkStyle}>Heritage</Link>
            <Link to="/contact" style={footerLinkStyle}>Inquiry</Link>
          </div>
          <div style={colStyle}>
            <h4 style={headingStyle}>Concierge</h4>
            <Link to="/faq" style={footerLinkStyle}>FAQ</Link>
            <Link to="/terms" style={footerLinkStyle}>Terms</Link>
            <Link to="/privacy" style={footerLinkStyle}>Privacy</Link>
          </div>
          <div style={colStyle}>
            <h4 style={headingStyle}>Connect</h4>
            <a href="#" style={footerLinkStyle}>Instagram</a>
            <a href="#" style={footerLinkStyle}>LinkedIn</a>
          </div>
        </div>
        <div style={bottomStyle}>
          <p>© 2026 Aurum | Himalayan Wanderers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const footerStyle: React.CSSProperties = {
  backgroundColor: 'var(--black)',
  color: 'var(--white)',
  padding: '100px 0 50px 0',
  borderTop: '1px solid var(--border-color)',
};

const containerStyle: React.CSSProperties = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '0 4vw',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '60px',
  marginBottom: '80px',
};

const colStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
};

const titleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  color: 'var(--aurum-gold)',
  letterSpacing: '0.2em',
  marginBottom: '10px',
};

const headingStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  textTransform: 'uppercase',
  letterSpacing: '0.15em',
  marginBottom: '10px',
  opacity: 0.9,
};

const textStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  opacity: 0.6,
  lineHeight: 1.6,
};

const footerLinkStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  textDecoration: 'none',
  color: 'inherit',
  opacity: 0.5,
  transition: 'opacity 0.3s ease',
};

const bottomStyle: React.CSSProperties = {
  borderTop: '1px solid rgba(255,255,255,0.05)',
  paddingTop: '30px',
  textAlign: 'center',
  fontSize: '0.8rem',
  opacity: 0.3,
};

export default Footer;
