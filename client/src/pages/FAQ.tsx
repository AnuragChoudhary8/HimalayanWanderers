import React from 'react';

const FAQ: React.FC = () => {
  const faqs = [
    { q: "What is inclusive in a Bespoke Collection?", a: "Every collection includes private mountain guiding, high-altitude logistics, luxury permits, and curated accommodation." },
    { q: "Do I need technical climbing experience?", a: "We offer journeys for all levels. From cultural luxury treks to technical alpine expeditions." },
    { q: "How is safety managed at high altitudes?", a: "Our teams carry advanced medical kits and maintaining 24/7 satellite communication with our base control center." }
  ];

  return (
    <main style={{ backgroundColor: 'var(--bg-color)', minHeight: '100vh' }}>
      <header style={headerStyle}>
        <div style={containerStyle}>
          <h1 style={titleStyle}>Concierge FAQ</h1>
          <p style={descStyle}>Everything you need to know about your luxury expedition.</p>
        </div>
      </header>

      <section style={{ padding: '100px 0' }}>
         <div style={containerStyle}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
               {faqs.map((faq, i) => (
                 <div key={i} style={faqItemStyle}>
                    <h3 style={faqTitleStyle}>{faq.q}</h3>
                    <p style={faqDescStyle}>{faq.a}</p>
                 </div>
               ))}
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

const faqItemStyle: React.CSSProperties = {
  marginBottom: '50px',
  paddingBottom: '30px',
  borderBottom: '1px solid var(--border-color)',
};

const faqTitleStyle: React.CSSProperties = {
  fontSize: '1.4rem',
  marginBottom: '15px',
  fontFamily: 'var(--font-display)',
};

const faqDescStyle: React.CSSProperties = {
  fontSize: '1.05rem',
  lineHeight: 1.6,
  opacity: 0.6,
};

export default FAQ;
