import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import gsap from 'gsap';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo('.navbar', 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.5 }
    );
  }, []);

  return (
    <nav className={`navbar ${isHidden ? 'nav-hidden' : ''}`} style={navStyle}>
      <Link to="/" className="nav-logo" style={logoStyle}>HW</Link>
      
      <div className="nav-links" style={linksStyle}>
        <Link to="/treks" style={linkStyle}>Collections</Link>
        <Link to="/about" style={linkStyle}>Heritage</Link>
        <Link to="/faq" style={linkStyle}>Concierge</Link>
        
        <button onClick={toggleTheme} className="theme-toggle" style={toggleStyle}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </nav>
  );
};

// Styles migrated from the elegant top bar design
const navStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '70px',
  padding: '0 4vw',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  zIndex: 99999,
  background: 'var(--navbar-bg)',
  backdropFilter: 'blur(15px) saturate(180%)',
  WebkitBackdropFilter: 'blur(15px) saturate(180%)',
  borderBottom: '0.5px solid var(--border-color)',
  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s ease, opacity 0.4s ease',
  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.03)',
};

const logoStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: '1.4rem',
  fontWeight: 700,
  color: 'var(--aurum-gold)',
  letterSpacing: '0.2em',
};

const linksStyle: React.CSSProperties = {
  display: 'flex',
  gap: '40px',
  alignItems: 'center',
};

const linkStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.25em',
  fontWeight: 500,
  opacity: 0.7,
  transition: 'var(--transition)',
};

const toggleStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  opacity: 0.7,
  transition: 'var(--transition)',
  cursor: 'pointer',
};

export default Navbar;
