import { useEffect, useState, useRef } from "react";
import { ScrambleText } from "./ScrambleText";
import { TelemetryCarousel } from "./TelemetryCarousel";
import { StatCardData } from "../types";

const VIDEO_SRC = "/videos/synapse.mp4";

const statsData: StatCardData[] = [
  {
    title: "PROJETS MENÉS",
    value: "450+",
    footer: "PROJETS D'ÉLECTRICITÉ LIVRÉS",
    details: ["Maisons individuelles & appartements", "Locaux commerciaux & industriels", "Sous-traitance de chantiers d'envergure"],
  },
  {
    title: "CÂBLES TIRÉS",
    value: "120km",
    footer: "LONGUEUR DE CÂBLAGE DÉPLOYÉE",
    details: ["Tirage de câbles de grosse section", "Pose de chemins de câbles optimisée", "Réseaux électriques haute fiabilité"],
  },
  {
    title: "EFFICACITÉ LUMINEUSE",
    value: "12.5k",
    footer: "SPOTS & RAILS LED POSÉS",
    details: ["Relamping complet de surfaces de vente", "Rails d'éclairage triphasés (3 allumages)", "Optimisation de la consommation d'énergie"],
  },
  {
    title: "BORNES DE RECHARGE",
    value: "150+",
    footer: "BORNES ÉLECTRIQUES INSTALLÉES",
    details: ["Infrastructures de recharge (IRVE)", "Solutions pour flottes de véhicules", "Bornes privées et commerciales"],
  },
  {
    title: "RÉACTIVITÉ INTERVENTION",
    value: "<24h",
    footer: "DÉLAI DE PRISE EN CHARGE",
    details: ["Équipes mobiles réactives en Alsace", "Prise de contact rapide pour étude", "Respect strict des plannings de livraison"],
  },
  {
    title: "SATISFACTION CLIENT",
    value: "99.2%",
    footer: "TAUX DE FIDÉLITÉ PARTENAIRES",
    details: ["Entreprises, promoteurs et architectes", "Relations de confiance à long terme", "Savoir-faire et suivi de confiance"],
  },
];

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));

const SERVICES = [
  "Relamping",
  "Remplacement de rampes d'éclairage dans les magasins",
  "Création d'éclairage sur rail 3 allumages avec pose des spots LED (magasins)",
  "Tirage de câble",
  "Tirage de câble grosse section",
  "Pose de chemin de câble",
  "Bornes électriques",
];

export function SynapseSection() {
  const [scrollActive, setScrollActive] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroDescRef = useRef<HTMLDivElement>(null);
  const cinematicInnerRef = useRef<HTMLDivElement>(null);
  const statsSectionRef = useRef<HTMLDivElement>(null);

  const smoothRef = useRef(0);
  const activatedRef = useRef(false);
  const entranceStartRef = useRef(0);
  const isSeekingRef = useRef(false);
  const nextSeekTimeRef = useRef<number | null>(null);

  const handleSeeking = () => {
    isSeekingRef.current = true;
  };
  const handleSeeked = () => {
    isSeekingRef.current = false;
    if (nextSeekTimeRef.current !== null) {
      const t = nextSeekTimeRef.current;
      nextSeekTimeRef.current = null;
      const video = videoRef.current;
      if (video && video.readyState >= 1 && video.duration > 0) {
        isSeekingRef.current = true;
        video.currentTime = t;
      }
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    let cleanupGestures = () => {};

    if (video) {
      video.autoplay = false;
      video.muted = true;
      video.playsInline = true;

      // Scroll-scrubbing sets currentTime on a PAUSED video. Desktop paints
      // seeked frames fine, but mobile browsers (esp. iOS Safari) won't render
      // a video that was never played — so we "prime" it with a brief play/pause.
      // iOS only allows play() inside a user gesture, hence the gesture listeners.
      const prime = () => {
        const pr = video.play();
        if (pr && typeof pr.then === 'function') {
          pr.then(() => video.pause()).catch(() => {});
        } else {
          try { video.pause(); } catch { /* noop */ }
        }
      };

      prime(); // works on desktop + Android (muted autoplay is allowed)

      const onGesture = () => {
        prime();
        cleanupGestures();
      };
      window.addEventListener('touchstart', onGesture, { passive: true });
      window.addEventListener('pointerdown', onGesture);
      window.addEventListener('scroll', onGesture, { passive: true });
      cleanupGestures = () => {
        window.removeEventListener('touchstart', onGesture);
        window.removeEventListener('pointerdown', onGesture);
        window.removeEventListener('scroll', onGesture);
      };
    }

    let rafId = 0;

    const tick = (now: number) => {
      const section = sectionRef.current;
      const vh = window.innerHeight;

      if (section) {
        const rect = section.getBoundingClientRect();
        const total = rect.height - vh;
        const rawProgress = total > 0 ? -rect.top / total : 0;
        const progress = clamp(rawProgress);

        // Activate the entrance once the section scrolls into view.
        const inView = rect.top < vh * 0.85 && rect.bottom > vh * 0.15;
        if (inView && !activatedRef.current) {
          activatedRef.current = true;
          entranceStartRef.current = now;
        }

        // Smooth the scrub target.
        let smooth = smoothRef.current;
        smooth += (progress - smooth) * 0.12;
        if (Math.abs(progress - smooth) < 0.0001) smooth = progress;
        smoothRef.current = smooth;

        setScrollActive(progress > 0.05);

        // Entrance zoom / fade-in of the video.
        let entranceZoom = 1.0;
        let entranceOpacity = 1.0;
        if (!activatedRef.current) {
          entranceZoom = 1.1;
          entranceOpacity = 0;
        } else {
          const elapsed = now - entranceStartRef.current;
          const p = Math.min(1, elapsed / 1200);
          const easeOut = 1 - Math.pow(1 - p, 3);
          entranceZoom = 1.1 - 0.1 * easeOut;
          entranceOpacity = Math.min(1, elapsed / 500);
          if (p >= 1 && !videoReady) setVideoReady(true);
        }

        // Scrub styles.
        const subtleBase = clamp((smooth - 0.05) / 0.45);
        const progressive = clamp((smooth - 0.55) / 0.4);
        const blurVal = subtleBase * 4 + progressive * 26;
        const scaleVal = 1.03 + clamp((smooth - 0.05) / 0.9) * 0.06;

        if (video) {
          video.style.filter = `blur(${blurVal}px)`;
          video.style.transform = `scale(${scaleVal * entranceZoom})`;
          video.style.opacity = String(entranceOpacity);

          if (video.readyState >= 1 && video.duration > 0) {
            const targetTime = clamp(smooth * video.duration, 0, video.duration);
            if (Math.abs(video.currentTime - targetTime) > 0.008) {
              if (!isSeekingRef.current && !video.seeking) {
                isSeekingRef.current = true;
                video.currentTime = targetTime;
              } else {
                nextSeekTimeRef.current = targetTime;
              }
            }
          }
        }

        // Hero fade + scale as it scrolls away.
        if (heroRef.current) {
          const heroOp = clamp(1 - progress / 0.24);
          const heroSc = 1 - 0.04 * clamp(progress / 0.24);
          heroRef.current.style.opacity = String(heroOp);
          heroRef.current.style.transform = `scale(${heroSc})`;
        }

        // Cinematic 3D paragraph fade in/out.
        if (cinematicInnerRef.current) {
          const narrow = window.innerWidth <= 768;
          if (narrow) {
            // On phones the 3D tilt makes the lower items overflow the viewport
            // (and get clipped), and the fade-out can hide info mid-read. Keep it
            // flat and simply fade it in once — so ALL the text stays readable.
            cinematicInnerRef.current.style.transform = 'none';
            cinematicInnerRef.current.style.opacity = String(clamp((progress - 0.05) / 0.12));
          } else {
            const yVal = -110 * clamp(progress / 0.7);
            let cinOp = 0;
            if (progress <= 0.1) cinOp = 0;
            else if (progress <= 0.26) cinOp = (progress - 0.1) / 0.16;
            else if (progress <= 0.5) cinOp = 1;
            else if (progress <= 0.72) cinOp = 1 - (progress - 0.5) / 0.22;
            else cinOp = 0;
            cinematicInnerRef.current.style.transform = `rotateX(20deg) translateY(${yVal}px) translateZ(15px)`;
            cinematicInnerRef.current.style.opacity = String(clamp(cinOp));
          }
        }

        // Reveal the stats carousel.
        if (statsSectionRef.current) {
          const sRect = statsSectionRef.current.getBoundingClientRect();
          if (sRect.top < vh * 0.9) statsSectionRef.current.classList.add("revealed");
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      cleanupGestures();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fade the hero description in once the video entrance completes.
  useEffect(() => {
    if (videoReady && heroDescRef.current) {
      heroDescRef.current.style.transition =
        "opacity 0.9s cubic-bezier(0.215,0.61,0.355,1) 0.2s, transform 0.9s cubic-bezier(0.215,0.61,0.355,1) 0.2s";
      heroDescRef.current.style.opacity = "1";
      heroDescRef.current.style.transform = "translateY(0)";
    }
  }, [videoReady]);

  return (
    <section ref={sectionRef} id="apropos" className="synapse" aria-label="À propos de Ran Electric">
      {/* Sticky video background, scoped to this section only */}
      <div className="synapse-bg">
        <video
          ref={videoRef}
          className="synapse-video"
          loop
          muted
          playsInline
          preload="auto"
          src={VIDEO_SRC}
          onSeeking={handleSeeking}
          onSeeked={handleSeeked}
        />
        <div className="synapse-bottom-blur" />
      </div>

      <div className="synapse-content">
        <div className="synapse-dot-grid" />

        {/* Hero */}
        <div ref={heroRef} className="synapse-hero">
          <div className="synapse-hero-inner">
            <div className="synapse-hero-grid">
              <div className="synapse-hero-title">
                <ScrambleText text="Ran" delay={100} scrollActive={scrollActive} videoReady={videoReady} />
                <ScrambleText text="Electric" delay={300} scrollActive={scrollActive} videoReady={videoReady} />
              </div>
              <div />
            </div>

            <div className="synapse-hero-grid synapse-hero-grid-bottom">
              <div ref={heroDescRef} className="synapse-hero-desc" style={{ opacity: 0, transform: "translateY(-30px)" }}>
                <p>
                  Ran Electric est une entreprise familiale spécialisée dans les travaux d’électricité générale, située à Mulhouse, dans le Haut-Rhin.
                </p>
                <p className="synapse-desc-p2">
                  Ran Electric intervient dans tous types de locaux, qu’il s’agisse de maisons individuelles, d’appartements, de locaux commerciaux ou industriels. L’entreprise propose une large gamme de services.
                </p>
              </div>
              <div className="synapse-hero-title synapse-hero-title-right">
                <ScrambleText text="Un" delay={200} scrollActive={scrollActive} videoReady={videoReady} />
                <ScrambleText text="Réseau" delay={400} scrollActive={scrollActive} videoReady={videoReady} />
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic parallax paragraph + services */}
        <div className="synapse-cinematic">
          <div ref={cinematicInnerRef} className="synapse-cinematic-inner">
            <div className="synapse-cinematic-copy">
              <h2>
                Sous-traitance spécialisée en électricité générale pour professionnels, grands groupes, promoteurs immobiliers et cabinet d’architecture.
              </h2>
              <p>
                Ran Electric, entreprise d’électricité générale en Alsace assure depuis des années des travaux d’électricité de sous-traitance spécialisées.
              </p>
              <p>
                Partenaire de grandes entreprises nationales et régionales, avec une réactivité et un suivi sérieux des missions confiées du début à la livraison.
              </p>
              <p>
                Nous restons très ouverts à l’idée de partager notre savoir-faire et notre expérience dans le cadre de nouvelles sous-traitances avec des partenaires sérieux.
              </p>

              <div className="synapse-services">
                {SERVICES.map((service, index) => (
                  <div key={index} className="synapse-service">
                    <span className="synapse-service-dot" />
                    <span className="synapse-service-label">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats carousel */}
        <div ref={statsSectionRef} className="synapse-stats">
          <TelemetryCarousel cards={statsData} />
        </div>
      </div>
    </section>
  );
}
