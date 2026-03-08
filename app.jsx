// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const { useEffect, useRef, useState } = React;

function App() {
  const containerRef = useRef(null);
  
  return (
    <div className="app-container" ref={containerRef}>
      <Navbar />
      <HeroSection />
      <ExplodedViewSection />
      <FeaturesSection />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar glass">
      <div className="nav-logo">
        <span className="logo-text">JBL</span>
      </div>
      <div className="nav-links">
        <a href="#discover">Discover</a>
        <a href="#engineering">Engineering</a>
        <a href="#features">Features</a>
      </div>
      <button className="nav-btn">Buy Now</button>
    </nav>
  );
}

function HeroSection() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const headphoneRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Intro Animation
      gsap.fromTo(textRef.current.children, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
      );
      
      gsap.fromTo(headphoneRef.current,
        { scale: 0.8, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power4.out", delay: 0.5 }
      );

      // Continuous floating animation
      gsap.to(headphoneRef.current, {
        y: "-=20",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" id="discover" ref={heroRef}>
      <div className="hero-content" ref={textRef}>
        <h2 className="hero-subtitle">Meticulously Crafted</h2>
        <h1 className="hero-title">Experience <br/><span className="gradient-text">Pure Audio</span></h1>
        <p className="hero-desc">Immerse yourself in precision-engineered sound with our flagship model, designed for audiophiles and professionals.</p>
      </div>
      <div className="hero-visual">
        <div className="glow-orb"></div>
        <img src="JBL.png" alt="JBL Headphone Active View" className="hero-img" ref={headphoneRef} />
      </div>
    </section>
  );
}

function ExplodedViewSection() {
  const sectionRef = useRef(null);
  const normalImgRef = useRef(null);
  const explodedImgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Scroll animation to transition images
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        }
      });
      
      // Fade out normal, scale up a bit to simulate zooming in
      tl.to(normalImgRef.current, { opacity: 0, scale: 1.2, duration: 1 }, 0);
      
      // Fade in exploded, animate it outwards from scaled down
      tl.fromTo(explodedImgRef.current, 
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1.1, duration: 1 }, 
        0
      );

      // Parallax for text
      gsap.fromTo(textRef.current, 
        { y: 100, opacity: 0 },
        { 
          y: 0, opacity: 1, 
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "center center",
            scrub: 1
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="exploded-section" id="engineering" ref={sectionRef}>
      <div className="exploded-visual">
        <img src="JBL.png" alt="Normal View" className="layer-img normal-layer" ref={normalImgRef} />
        <img src="JBL Exploded Diagram.png" alt="Exploded View" className="layer-img exploded-layer" ref={explodedImgRef} />
      </div>
      <div className="exploded-text glass-panel" ref={textRef}>
        <div className="badge">Precision</div>
        <h2>Engineering <br/>Inside Out</h2>
        <p>Every single component is designed with obsessive attention to detail, maximizing acoustic performance while keeping the profile impossibly sleek.</p>
        
        <ul className="spec-list">
          <li><strong>40mm Drivers:</strong> Custom tuned neodymium.</li>
          <li><strong>Acoustic Chamber:</strong> Zero resonance alloy.</li>
          <li><strong>Logic Board:</strong> Ultra-low latency processing.</li>
        </ul>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const sectionRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray('.feature-card').forEach((card, i) => {
        gsap.fromTo(card, 
          { y: 100, opacity: 0 },
          { 
            y: 0, opacity: 1, 
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="features-section" id="features" ref={sectionRef}>
      <h2 className="section-title text-center mb-16">Uncompromising Quality</h2>
      
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-img-container">
            <img src="Earcup Detail View.png" alt="Earcup Detail" className="feature-img" />
          </div>
          <div className="feature-info">
            <h3>Ergonomic Earcup Design</h3>
            <p>Sculpted to match the natural geometry of the ear, providing perfect clamping force without fatigue.</p>
          </div>
        </div>
        
        <div className="feature-card reverse">
          <div className="feature-img-container">
            <img src="Earpad Material Close-up.png" alt="Earpad Detail" className="feature-img" />
          </div>
          <div className="feature-info">
            <h3>Memory Foam Comfort</h3>
            <p>Wrapped in premium protein leather, the high-density memory foam creates an optimal acoustic seal while feeling incredibly soft.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer glass">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>JBL</h2>
          <p>Elevating sound to an art form.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Products</h4>
            <a href="#">Over-Ear</a>
            <a href="#">In-Ear</a>
            <a href="#">Accessories</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#">Contact Us</a>
            <a href="#">Warranty</a>
            <a href="#">Manuals</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 JBL Audio. All rights reserved.</p>
      </div>
    </footer>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
