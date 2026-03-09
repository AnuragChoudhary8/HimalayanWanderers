import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Trek, getTrekBySlug } from '../api/treks';
import { Calendar, MapPin, Clock, BarChart, ChevronRight } from 'lucide-react';

const TrekDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [trek, setTrek] = useState<Trek | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrek = async () => {
      if (!slug) return;
      try {
        const data = await getTrekBySlug(slug);
        setTrek(data);
      } catch (err) {
        console.error('Failed to fetch trek:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrek();
  }, [slug]);

  if (loading) return <div style={statusStyle}>Unveiling Destination...</div>;
  if (!trek) return <div style={statusStyle}>Destination not found.</div>;

  return (
    <main style={mainStyle}>
      {/* Hero Gallery */}
      <section style={heroSectionStyle}>
        <img src={trek.images[0]} alt={trek.name} style={heroImgStyle} />
        <div style={heroOverlayStyle}>
           <div style={containerStyle}>
              <span style={eyebrowStyle}>{trek.location}</span>
              <h1 style={titleStyle}>{trek.name}</h1>
           </div>
        </div>
      </section>

      <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: '1fr 380px', gap: '80px', padding: '100px 4vw' }}>
        {/* Main Content */}
        <section>
          <div style={metaGridStyle}>
             <div style={metaItemStyle}>
                <Clock size={20} color="var(--aurum-gold)" />
                <div>
                   <span style={metaLabelStyle}>Duration</span>
                   <p style={metaValueStyle}>{trek.duration}</p>
                </div>
             </div>
             <div style={metaItemStyle}>
                <BarChart size={20} color="var(--aurum-gold)" />
                <div>
                   <span style={metaLabelStyle}>Difficulty</span>
                   <p style={metaValueStyle}>{trek.difficulty}</p>
                </div>
             </div>
             <div style={metaItemStyle}>
                <MapPin size={20} color="var(--aurum-gold)" />
                <div>
                   <span style={metaLabelStyle}>Elevation</span>
                   <p style={metaValueStyle}>{trek.elevation}</p>
                </div>
             </div>
          </div>

          <div style={contentBlockStyle}>
             <h2 style={sectionTitleStyle}>The Experience</h2>
             <p style={paragraphStyle}>{trek.description}</p>
          </div>

          <div style={contentBlockStyle}>
             <h2 style={sectionTitleStyle}>Bespoke Itinerary</h2>
             <p style={paragraphStyle}>Your journey is curated to the finest detail. Below is a high-level overview of the expedition milestones.</p>
             {/* Dynamic itinerary would go here */}
             <div style={itineraryStubStyle}>
                {[1, 2, 3].map(day => (
                  <div key={day} style={itineraryDayStyle}>
                    <span style={dayNumStyle}>Day 0{day}</span>
                    <p style={dayTextStyle}>Arrival and orientation at the luxury base camp. Acclimatization and briefing with our expert guides.</p>
                  </div>
                ))}
             </div>
          </div>
        </section>

        {/* Floating Reservation Sidebar */}
        <aside style={sidebarStyle}>
           <div style={sidebarInnerStyle}>
              <h3 style={sidebarTitleStyle}>Reserve Your Voyage</h3>
              <div style={priceBoxStyle}>
                 <span style={priceLabelStyle}>All-inclusive from</span>
                 <p style={priceValueStyle}>${trek.price}</p>
              </div>
              
              <div style={inputGroupStyle}>
                 <label style={labelStyle}>Preferred Date</label>
                 <div style={inputWrapperStyle}>
                    <Calendar size={18} opacity={0.5} />
                    <input type="text" placeholder="Select Season" style={inputStyle} />
                 </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                style={bookingBtnStyle}
              >
                 Begin Reservation
                 <ChevronRight size={18} />
              </button>
              
              <p style={sidebarMutedStyle}>Price includes private guiding, luxury permits, and all high-altitude logistics.</p>
           </div>
        </aside>
      </div>
    </main>
  );
};

const mainStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-color)',
};

const heroSectionStyle: React.CSSProperties = {
  position: 'relative',
  height: '70vh',
  width: '100%',
  overflow: 'hidden',
};

const heroImgStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const heroOverlayStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(to top, var(--bg-color), transparent 70%)',
  display: 'flex',
  alignItems: 'flex-end',
  paddingBottom: '60px',
};

const containerStyle: React.CSSProperties = {
  maxWidth: '1400px',
  margin: '0 auto',
  width: '100%',
};

const statusStyle: React.CSSProperties = {
  height: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '1.2rem',
  fontFamily: 'var(--font-display)',
  opacity: 0.5,
};

const eyebrowStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  textTransform: 'uppercase',
  letterSpacing: '0.3em',
  color: 'var(--aurum-gold)',
  display: 'block',
  marginBottom: '10px',
  fontWeight: 600,
};

const titleStyle: React.CSSProperties = {
  fontSize: 'clamp(3rem, 5vw, 4.5rem)',
  lineHeight: 1,
  fontWeight: 400,
};

const metaGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '30px',
  marginBottom: '60px',
  padding: '30px',
  border: '1px solid var(--border-color)',
  borderRadius: '12px',
};

const metaItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
};

const metaLabelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  opacity: 0.5,
  letterSpacing: '0.1em',
};

const metaValueStyle: React.CSSProperties = {
  fontSize: '1rem',
  fontWeight: 600,
};

const contentBlockStyle: React.CSSProperties = {
  marginBottom: '60px',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1.8rem',
  marginBottom: '20px',
  fontFamily: 'var(--font-display)',
};

const paragraphStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  lineHeight: 1.8,
  opacity: 0.7,
  marginBottom: '20px',
};

const itineraryStubStyle: React.CSSProperties = {
  marginTop: '30px',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
};

const itineraryDayStyle: React.CSSProperties = {
  display: 'flex',
  gap: '30px',
  paddingBottom: '20px',
  borderBottom: '1px solid var(--border-color)',
};

const dayNumStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  fontWeight: 700,
  color: 'var(--aurum-gold)',
  textTransform: 'uppercase',
  minWidth: '60px',
};

const dayTextStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  opacity: 0.6,
};

const sidebarStyle: React.CSSProperties = {
  position: 'relative',
};

const sidebarInnerStyle: React.CSSProperties = {
  position: 'sticky',
  top: '120px',
  padding: '40px',
  border: '1px solid var(--border-color)',
  borderRadius: '16px',
  backgroundColor: 'var(--bg-color)',
  boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
};

const sidebarTitleStyle: React.CSSProperties = {
  fontSize: '1.4rem',
  marginBottom: '25px',
  fontFamily: 'var(--font-display)',
};

const priceBoxStyle: React.CSSProperties = {
  marginBottom: '30px',
};

const priceLabelStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  opacity: 0.5,
  textTransform: 'uppercase',
};

const priceValueStyle: React.CSSProperties = {
  fontSize: '2.5rem',
  fontWeight: 700,
  color: 'var(--aurum-gold)',
  marginTop: '5px',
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
};

const inputWrapperStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '12px 15px',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
};

const inputStyle: React.CSSProperties = {
  border: 'none',
  background: 'none',
  color: 'inherit',
  width: '100%',
  fontSize: '0.95rem',
  outline: 'none',
};

const bookingBtnStyle: React.CSSProperties = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  padding: '18px',
  backgroundColor: 'var(--aurum-gold)',
  color: 'white',
  borderRadius: '40px',
  fontWeight: 600,
  fontSize: '1rem',
  transition: 'transform 0.3s ease',
  marginTop: '10px',
};

const sidebarMutedStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  textAlign: 'center',
  marginTop: '20px',
  opacity: 0.4,
  lineHeight: 1.4,
};

export default TrekDetail;
