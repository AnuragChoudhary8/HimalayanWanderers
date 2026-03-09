import React, { useState } from 'react';
import { ChevronRight, CreditCard, User, PlaneTakeoff } from 'lucide-react';

const Checkout: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <main style={mainStyle}>
      <header style={headerStyle}>
        <div style={containerStyle}>
          <h1 style={titleStyle}>Finalize Reservation</h1>
          <div style={progressBarStyle}>
             <div style={{...progressStepStyle, opacity: step >= 1 ? 1 : 0.3}}>1. Traveler Info</div>
             <div style={lineStyle}></div>
             <div style={{...progressStepStyle, opacity: step >= 2 ? 1 : 0.3}}>2. Payment Details</div>
          </div>
        </div>
      </header>

      <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: '1fr 400px', gap: '80px', padding: '80px 4vw' }}>
         <section>
            {step === 1 ? (
              <div style={formBlockStyle}>
                 <div style={sectionHeaderStyle}>
                    <User size={24} color="var(--aurum-gold)" />
                    <h2 style={sectionTitleStyle}>Primary Traveler</h2>
                 </div>
                 
                 <div style={inputGridStyle}>
                    <div style={inputGroupStyle}>
                       <label style={labelStyle}>Full Name</label>
                       <input type="text" placeholder="John Wanderer" style={inputStyle} />
                    </div>
                    <div style={inputGroupStyle}>
                       <label style={labelStyle}>Email Address</label>
                       <input type="email" placeholder="john@example.com" style={inputStyle} />
                    </div>
                 </div>

                 <div style={inputGroupStyle}>
                    <label style={labelStyle}>Dietary Requirements / Medical Notes</label>
                    <textarea placeholder="Any specific needs for high-altitude trekking..." style={textareaStyle}></textarea>
                 </div>

                 <button onClick={() => setStep(2)} style={nextBtnStyle}>
                    Proceed to Payment
                    <ChevronRight size={18} />
                 </button>
              </div>
            ) : (
              <div style={formBlockStyle}>
                 <div style={sectionHeaderStyle}>
                    <CreditCard size={24} color="var(--aurum-gold)" />
                    <h2 style={sectionTitleStyle}>Secure Payment</h2>
                 </div>
                 <p style={paragraphStyle}>Transactions are encrypted and processed via Stripe.</p>
                 
                 <div style={stripeStubStyle}>
                    <div style={{ opacity: 0.4 }}>Stripe Payment Element Placeholder</div>
                 </div>

                 <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
                    <button onClick={() => setStep(1)} style={backBtnStyle}>Back</button>
                    <button style={nextBtnStyle}>Authorize Payment</button>
                 </div>
              </div>
            )}
         </section>

         <aside style={summarySidebarStyle}>
            <h3 style={summaryTitleStyle}>Expedition Summary</h3>
            <div style={summaryItemStyle}>
               <PlaneTakeoff size={20} opacity={0.5} />
               <div>
                  <p style={itemLabelStyle}>Destination</p>
                  <p style={itemValueStyle}>The Himalayan Traverse</p>
               </div>
            </div>
            <div style={summaryDividerStyle}></div>
            <div style={priceRowStyle}>
               <span>Subtotal</span>
               <span>$4,500.00</span>
            </div>
            <div style={priceRowStyle}>
               <span>Bespoke Logistics Fee</span>
               <span>$500.00</span>
            </div>
            <div style={totalRowStyle}>
               <span>Total Investment</span>
               <span>$5,000.00</span>
            </div>
         </aside>
      </div>
    </main>
  );
};

const mainStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-color)',
  minHeight: '100vh',
};

const headerStyle: React.CSSProperties = {
  padding: '160px 0 60px 0',
  borderBottom: '1px solid var(--border-color)',
  backgroundColor: 'var(--black)',
  color: 'white',
};

const containerStyle: React.CSSProperties = {
  maxWidth: '1400px',
  margin: '0 auto',
  width: '100%',
};

const titleStyle: React.CSSProperties = {
  fontSize: '2.5rem',
  marginBottom: '30px',
  fontFamily: 'var(--font-display)',
};

const progressBarStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
};

const progressStepStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  fontWeight: 600,
};

const lineStyle: React.CSSProperties = {
  width: '40px',
  height: '1px',
  backgroundColor: 'rgba(255,255,255,0.2)',
};

const formBlockStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-color)',
};

const sectionHeaderStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  marginBottom: '40px',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontFamily: 'var(--font-display)',
};

const inputGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '30px',
  marginBottom: '30px',
};

const inputGroupStyle: React.CSSProperties = {
  marginBottom: '25px',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  marginBottom: '10px',
  opacity: 0.6,
  letterSpacing: '0.05em',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px 20px',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  backgroundColor: 'transparent',
  color: 'inherit',
  fontSize: '1rem',
  outline: 'none',
};

const textareaStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px 20px',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  backgroundColor: 'transparent',
  color: 'inherit',
  fontSize: '1rem',
  minHeight: '120px',
  outline: 'none',
  resize: 'vertical',
};

const nextBtnStyle: React.CSSProperties = {
  padding: '18px 40px',
  backgroundColor: 'var(--aurum-gold)',
  color: 'white',
  borderRadius: '40px',
  fontWeight: 600,
  fontSize: '1rem',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
};

const backBtnStyle: React.CSSProperties = {
  padding: '18px 40px',
  border: '1px solid var(--border-color)',
  color: 'inherit',
  borderRadius: '40px',
  fontWeight: 600,
};

const paragraphStyle: React.CSSProperties = {
  opacity: 0.6,
  marginBottom: '30px',
};

const stripeStubStyle: React.CSSProperties = {
  padding: '60px',
  border: '2px dashed var(--border-color)',
  borderRadius: '12px',
  textAlign: 'center',
};

const summarySidebarStyle: React.CSSProperties = {
  padding: '40px',
  backgroundColor: 'var(--black)',
  color: 'white',
  borderRadius: '16px',
  height: 'fit-content',
};

const summaryTitleStyle: React.CSSProperties = {
  fontSize: '1.2rem',
  fontFamily: 'var(--font-display)',
  marginBottom: '30px',
  color: 'var(--aurum-gold)',
};

const summaryItemStyle: React.CSSProperties = {
  display: 'flex',
  gap: '15px',
  alignItems: 'center',
  marginBottom: '30px',
};

const itemLabelStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  opacity: 0.5,
  textTransform: 'uppercase',
};

const itemValueStyle: React.CSSProperties = {
  fontSize: '1rem',
  fontWeight: 600,
};

const summaryDividerStyle: React.CSSProperties = {
  height: '1px',
  backgroundColor: 'rgba(255,255,255,0.1)',
  margin: '30px 0',
};

const priceRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.9rem',
  opacity: 0.6,
  marginBottom: '15px',
};

const totalRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '1.2rem',
  fontWeight: 700,
  marginTop: '30px',
  paddingTop: '20px',
  borderTop: '1px solid rgba(255,255,255,0.1)',
};

export default Checkout;
