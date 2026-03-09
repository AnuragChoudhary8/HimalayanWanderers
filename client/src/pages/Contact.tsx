import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <main style={{ backgroundColor: 'var(--bg-color)', minHeight: '100vh' }}>
      <header style={headerStyle}>
        <div style={containerStyle}>
          <h1 style={titleStyle}>Private Inquiry</h1>
          <p style={descStyle}>Connect with our expert adventure designers for a bespoke consultation.</p>
        </div>
      </header>

      <section style={{ padding: '100px 0' }}>
         <div style={containerStyle}>
            <div style={gridStyle}>
               <div style={formWrapperStyle}>
                  <div style={inputGroupStyle}>
                     <label style={labelStyle}>Full Name</label>
                     <input type="text" style={inputStyle} />
                  </div>
                  <div style={inputGroupStyle}>
                     <label style={labelStyle}>Email Address</label>
                     <input type="email" style={inputStyle} />
                  </div>
                  <div style={inputGroupStyle}>
                     <label style={labelStyle}>Message</label>
                     <textarea style={textareaStyle}></textarea>
                  </div>
                  <button style={btnStyle}>Send Inquiry</button>
               </div>

               <div style={infoWrapperStyle}>
                  <div style={infoItemStyle}>
                     <Mail size={20} color="var(--aurum-gold)" />
                     <p>concierge@aurum.travel</p>
                  </div>
                  <div style={infoItemStyle}>
                     <Phone size={20} color="var(--aurum-gold)" />
                     <p>+44 20 7946 0958</p>
                  </div>
                  <div style={infoItemStyle}>
                     <MapPin size={20} color="var(--aurum-gold)" />
                     <p>Mayfair, London</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </main>
  );
};

const containerStyle: React.CSSProperties = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '0 4vw',
};

const headerStyle: React.CSSProperties = {
  padding: '180px 0 80px 0',
  borderBottom: '1px solid var(--border-color)',
};

const titleStyle: React.CSSProperties = {
  fontSize: '3.5rem',
  marginBottom: '20px',
  fontFamily: 'var(--font-display)',
};

const descStyle: React.CSSProperties = {
  fontSize: '1.2rem',
  opacity: 0.5,
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 350px',
  gap: '100px',
};

const formWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '30px',
};

const inputGroupStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
};

const labelStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  opacity: 0.6,
  letterSpacing: '0.1em',
};

const inputStyle: React.CSSProperties = {
  padding: '14px',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  backgroundColor: 'transparent',
  color: 'inherit',
  outline: 'none',
};

const textareaStyle: React.CSSProperties = {
  padding: '14px',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  backgroundColor: 'transparent',
  color: 'inherit',
  minHeight: '150px',
  outline: 'none',
};

const btnStyle: React.CSSProperties = {
  alignSelf: 'flex-start',
  padding: '18px 45px',
  backgroundColor: 'var(--aurum-gold)',
  color: 'white',
  borderRadius: '40px',
  fontWeight: 600,
};

const infoWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  justifyContent: 'center',
};

const infoItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  fontSize: '1.1rem',
};

export default Contact;
