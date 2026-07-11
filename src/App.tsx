import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { SynapseSection } from './components/SynapseSection';
import { RanServices } from './components/RanServices';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const LIGHT_IMG = '/images/hero-light.webp';
const DARK_IMG = '/images/hero-dark.webp';

const PARTNERS = [
  { src: '/logos/eiffage.webp', alt: 'Eiffage Construction' },
  { src: '/logos/sovec.webp', alt: 'Sovec Entreprises' },
  { src: '/logos/vincentz.webp', alt: 'Groupe Vincentz' },
  { src: '/logos/schneider.webp', alt: 'Schneider Electric' },
  { src: '/logos/abb.webp', alt: 'ABB' },
  { src: '/logos/hager.webp', alt: 'Hager' },
  { src: '/logos/michaud.webp', alt: 'Michaud' },
  { src: '/logos/septam.webp', alt: 'Septam' },
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const bgFrontRef = useRef<HTMLDivElement | null>(null);
  const bgBackRef = useRef<HTMLDivElement | null>(null);
  const animatingRef = useRef<boolean>(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }, [isDark]);

  useEffect(() => {
    if (bgFrontRef.current) {
      bgFrontRef.current.style.backgroundImage = `url(${DARK_IMG})`;
    }
    if (bgBackRef.current) {
      bgBackRef.current.style.backgroundImage = `url(${DARK_IMG})`;
    }

    // Preload + decode both hero images so the first theme switch is instant
    // instead of stuttering while the 3.8 MB opposite image is fetched.
    [LIGHT_IMG, DARK_IMG].forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }, []);

  const toggleTheme = (toDark: boolean) => {
    if (isDark === toDark || animatingRef.current) {
      return;
    }
    animatingRef.current = true;

    const targetImg = toDark ? DARK_IMG : LIGHT_IMG;

    if (bgBackRef.current) {
      bgBackRef.current.style.backgroundImage = `url(${targetImg})`;
    }

    if (bgFrontRef.current) {
      bgFrontRef.current.classList.add('pull-down');
    }

    setTimeout(() => {
      setIsDark(toDark);
      if (bgFrontRef.current) {
        bgFrontRef.current.style.backgroundImage = `url(${targetImg})`;
      }
      setTimeout(() => {
        if (bgFrontRef.current) {
          bgFrontRef.current.classList.remove('pull-down');
        }
        animatingRef.current = false;
      }, 30);
    }, 300);
  };

  const scrollToId = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
    <div id="hero-section" className="hero">
      <div id="top-overlay" className="blur-overlay blur-overlay-top"></div>
      <div id="bottom-overlay" className="blur-overlay blur-overlay-bottom"></div>
      <div id="bg-wrapper" className="hero-bg-wrapper">
        <div id="bg-back-div" ref={bgBackRef} className="hero-bg bg-back"></div>
        <div id="bg-front-div" ref={bgFrontRef} className="hero-bg bg-front"></div>
      </div>
      
      <nav id="navbar-id" className="navbar">
        <a id="logo-container-id" className="logo-container" href="#hero-section" onClick={scrollToId('hero-section')} aria-label="Ran Electric — retour en haut">
          <img
            id="logo-mark"
            className="logo-mark"
            src="/logo-mark.webp"
            alt="Ran Electric"
            width={44}
            height={44}
            decoding="async"
          />
          <span id="brand-name-id" className="brand-name">Ran Electric</span>
        </a>

        <div id="nav-links-id" className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a id="nav-link-about" href="#apropos" onClick={scrollToId('apropos')}>À propos</a>
          <a id="nav-link-cases" href="#realisations" onClick={scrollToId('realisations')}>Nos réalisations</a>
          <a id="nav-link-faq" href="#faq" onClick={scrollToId('faq')}>FAQ</a>
          <button id="cta-drawer" className="cta-button drawer-cta" onClick={scrollToId('contact')}>Devis instantané</button>
        </div>

        <button id="cta-navbar" className="cta-button nav-cta" onClick={scrollToId('contact')}>Devis instantané</button>
        
        <div 
          id="hamburger-id" 
          className={`hamburger ${menuOpen ? 'active' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
      
      <div id="hero-content-id" className="hero-content">
        <h1 id="hero-title-id" className="hero-title">
          Sous-traitance spécialisée en{' '}
          <span id="title-accent-id" className="title-accent">électricité générale</span>
          {' '}pour professionnels
        </h1>
        
        <div id="theme-toggle-id" className="theme-toggle">
          <div 
            id="toggle-indicator-id" 
            className="toggle-indicator" 
            style={{ 
              transform: isDark ? 'translateX(calc(100% + 4px))' : 'translateX(0)' 
            }}
          ></div>
          <button 
            id="toggle-btn-morning" 
            className={`toggle-btn ${!isDark ? 'active' : ''}`} 
            onClick={() => toggleTheme(false)}
          >
            <span id="morning-label" className="label">Jour</span>
            <span id="morning-subtext" className="subtext">0 € d’électricité</span>
          </button>
          <button 
            id="toggle-btn-night" 
            className={`toggle-btn ${isDark ? 'active' : ''}`} 
            onClick={() => toggleTheme(true)}
          >
            <span id="night-label" className="label">Nuit</span>
            <span id="night-subtext" className="subtext">0 € d’électricité</span>
          </button>
        </div>
        
        <p id="hero-footer-id" className="hero-footer">
          Ran Electric, entreprise d’électricité générale en Alsace assure depuis des années des travaux d’électricité de sous-traitance spécialisées.
        </p>
      </div>
    </div>

    <section id="partners-section" className="partners" aria-label="Nos partenaires">
      <p className="partners-label">Nos partenaires &amp; fabricants</p>
      <div className="marquee">
        <div className="marquee-track">
          {[...PARTNERS, ...PARTNERS].map((p, i) => (
            <img
              key={i}
              className="partner-logo"
              src={p.src}
              alt={p.alt}
              loading="eager"
              decoding="async"
              draggable={false}
              aria-hidden={i >= PARTNERS.length}
            />
          ))}
        </div>
      </div>
    </section>

    <SynapseSection />

    <RanServices />

    <div className="ran-services">
      <ContactSection />
      <Footer />
    </div>
    </>
  );
}
