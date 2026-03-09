import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ZoomMosaic: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Zoom Logic for multiple layers
      const layers = [
        { el: '#zpm-l0', scale: 4 },
        { el: '#zpm-l1', scale: 3 },
        { el: '#zpm-l2', scale: 3.5 },
        { el: '#zpm-l3', scale: 3 },
        { el: '#zpm-l4', scale: 3.5 }
      ];
      
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        scrub: true,
        pin: true,
        onUpdate: (self) => {
          const p = self.progress;
          
          layers.forEach(layer => {
            const el = document.querySelector(layer.el) as HTMLElement;
            if (el) {
              const s = 1 + (p * (layer.scale - 1));
              el.style.transform = `scale(${s})`;
            }
          });

          // Text Reveal at 80% progress
          if (p > 0.8) {
            gsap.to('.zr-reveal', {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.1,
              ease: "power3.out",
              overwrite: 'auto'
            });
          } else if (p < 0.7) {
            gsap.to('.zr-reveal', {
              opacity: 0,
              y: 40,
              duration: 0.5,
              ease: "power2.in",
              overwrite: 'auto'
            });
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const imageSrcs = [
    "https://images.unsplash.com/photo-1519904981063-b0cf448d479e",
    "https://images.unsplash.com/photo-1547234935-80c7145ec969",
    "https://images.unsplash.com/photo-1516912481808-3406841bd33c",
    "https://images.unsplash.com/photo-1574185741308-e6d168e4be86",
    "https://images.unsplash.com/photo-1522163182402-834f871fd851"
  ];

  return (
    <section ref={containerRef} className="zp-mosaic" style={containerStyle}>
      <div ref={stickyRef} className="zp-mosaic-sticky" style={stickyStyle}>
        
        {/* Layer 0: CENTERPIECE */}
        <div className="zpm-layer" id="zpm-l0" style={{...layerStyle, zIndex: 10, overflow: 'visible'}}>
           <div style={integratedRevealWrapper}>
              <div style={mockViewport}>
                 <img src={imageSrcs[0]} alt="Everest" style={imgStyle} />
                 <div className="zr-overlay" style={overlayStyle}></div>
                 <div className="zr-content" style={contentStyle}>
                    <p className="zr-reveal" style={zrEyebrow}>A World Above The Clouds</p>
                    <h2 className="zr-reveal" style={zrTitle}>Where the Earth<br/>Meets the Sky</h2>
                 </div>
              </div>
           </div>
        </div>

        {/* Floating Background Layers */}
        <div className="zpm-layer" id="zpm-l1" style={{...layerStyle, top:'-10%', left:'60%', width: '30%', height:'40%'}}>
           <img src={imageSrcs[1]} alt="Peak" style={imgStyle} />
        </div>
        <div className="zpm-layer" id="zpm-l2" style={{...layerStyle, top:'20%', left:'-10%', width: '40%', height:'60%'}}>
           <img src={imageSrcs[2]} alt="Pass" style={imgStyle} />
        </div>
        <div className="zpm-layer" id="zpm-l3" style={{...layerStyle, top:'60%', left:'70%', width: '35%', height:'45%'}}>
           <img src={imageSrcs[3]} alt="Valey" style={imgStyle} />
        </div>
        <div className="zpm-layer" id="zpm-l4" style={{...layerStyle, top:'80%', left:'5%', width: '30%', height:'35%'}}>
           <img src={imageSrcs[4]} alt="Lake" style={imgStyle} />
        </div>

      </div>
    </section>
  );
};

// Styles for full cinematic zoom effect
const containerStyle: React.CSSProperties = {
  position: 'relative',
  height: '350vh',
  width: '100%',
};

const stickyStyle: React.CSSProperties = {
  position: 'sticky',
  top: 0,
  height: '100vh',
  width: '100%',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#050505',
};

const layerStyle: React.CSSProperties = {
  position: 'absolute',
  width: '25vw',
  height: '25vh',
  transition: 'transform 0.1s linear',
};

const integratedRevealWrapper: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '100vw',
  height: '100vh',
  backgroundColor: 'transparent',
};

const mockViewport: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  width: '100vw',
  height: '100vh',
  transform: 'translate(-50%, -50%) scale(0.25)',
  transformOrigin: 'center',
  overflow: 'hidden',
};

const imgStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const overlayStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
};

const contentStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '100%',
  textAlign: 'center',
  color: 'white',
};

const zrEyebrow: React.CSSProperties = {
  fontSize: '1.2rem',
  textTransform: 'uppercase',
  letterSpacing: '0.4em',
  marginBottom: '20px',
  opacity: 0,
  transform: 'translateY(20px)',
};

const zrTitle: React.CSSProperties = {
  fontSize: '8rem',
  fontFamily: 'var(--font-display)',
  lineHeight: 0.9,
  opacity: 0,
  transform: 'translateY(40px)',
};

export default ZoomMosaic;
