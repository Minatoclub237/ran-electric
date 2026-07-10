import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { cn } from "../lib/utils";

// 1. Material Symbols Icon component
type MIconProps = {
  name: string;
  size?: number;
  className?: string;
  fill?: 0 | 1;
  weight?: number;
  grade?: number;
  opsz?: number;
};

export const MIcon = ({
  name,
  size = 20,
  className,
  fill = 0,
  weight = 400,
  grade = 0,
  opsz = 24,
}: MIconProps) => (
  <span
    className={cn("material-symbols-outlined leading-none select-none", className)}
    style={{
      fontSize: size,
      fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opsz}`,
    }}
  >
    {name}
  </span>
);

// 2. FadeUp scroll reveal animation component
type FadeUpProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  key?: string | number;
};

export const FadeUp = ({ children, delay = 0, className }: FadeUpProps) => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// 3. Spotlight Border styled overlay helper
export const spotlightMaskStyle = (size: number, intensity: number) => ({
  background: `radial-gradient(${size}px circle at var(--spot-x, -200px) var(--spot-y, -200px), rgba(255,255,255,${intensity}), rgba(255,255,255,0) 60%)`,
  padding: "1px",
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  maskComposite: "exclude",
} as const);

type SpotlightBorderProps = {
  as?: "div" | "button" | "section";
  children: React.ReactNode;
  radius?: "xl" | "2xl" | "3xl" | "full";
  size?: number;
  intensity?: number;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  key?: string | number;
};

export const SpotlightBorder = ({
  as = "div",
  children,
  radius = "2xl",
  size = 280,
  intensity = 0.4,
  className,
  onClick,
  ...props
}: SpotlightBorderProps) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const radiusClass = {
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
    full: "rounded-full",
  }[radius];

  const Component = as;

  return (
    <Component
      ref={ref as any}
      onClick={onClick}
      className={cn("relative overflow-hidden", radiusClass, className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
        style={spotlightMaskStyle(size, intensity)}
      />
      <div className="relative z-20 w-full h-full">
        {children}
      </div>
    </Component>
  );
};

// 4. Radix Accordion custom building blocks (shadcn-inspired)
const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "relative rounded-2xl border border-white/10 bg-landing-surface px-6 [&[data-state=open]]:bg-landing-surface-hover transition-all duration-300",
      className
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-7 text-left text-sm sm:text-base font-medium text-foreground transition-all hover:no-underline group [&>svg]:hidden cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-7 text-xs sm:text-sm text-foreground/60 leading-relaxed font-sans font-light", className)}>
      {children}
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = "AccordionContent";

// 5. Data Definitions
export type CategoryKey = "general" | "security" | "recharge";

export const categories = [
  { key: "general" as CategoryKey, label: "Électricité Générale" },
  { key: "security" as CategoryKey, label: "Sécurité & Domotique" },
  { key: "recharge" as CategoryKey, label: "Bornes & Mobilité" },
];

export const faqs: Record<CategoryKey, { q: string; a: string }[]> = {
  general: [
    { q: "Quels types de travaux d'électricité générale réalisez-vous ?", a: "RAN ELECTRIC intervient sur tous les projets électriques tertiaires et industriels : pose de chemins de câbles (CFO/CFA), tirage de câbles de puissance et réseau, raccordements d'armoires et tableaux électriques (TGBT) et installation d'équipements électriques réglementés." },
    { q: "Qu'est-ce que le service de 'levée de réserves' ?", a: "La levée de réserves intervient après l'achèvement d'un chantier d'électricité si des anomalies ou des défauts de conformité ont été signalés. RAN ELECTRIC prend le relais pour corriger rapidement et méthodiquement tous les points bloquants afin de valider définitivement vos installations." },
    { q: "Quelles sont les spécificités d'une installation électrique tertiaire ?", a: "Le secteur tertiaire requiert une alimentation triphasée ou monophasée, des armoires de puissance adaptées, et répond à des exigences normatives strictes (NF C 15-100, éclairage de sécurité, éclairage basse consommation, et plans d'évacuation) différentes de l'électricité résidentielle." },
    { q: "Intervenez-vous pour des travaux d'urgence ou de dépannage ?", a: "Oui, nos équipes d'électriciens qualifiés interviennent rapidement pour diagnostiquer les pannes de distribution, de disjoncteurs ou de liaisons de câbles sur vos sites tertiaires et industriels." },
    { q: "Comment assurez-vous l'évolutivité des installations électriques ?", a: "Nous concevons chaque armoire électrique et TGBT avec une réserve de puissance structurée (généralement 30% d'espace libre minimum). Cela vous permet d'intégrer facilement de futurs équipements sans devoir restructurer tout votre réseau." },
  ],
  security: [
    { q: "Quels équipements proposez-vous pour la sécurité incendie ?", a: "Nous installons des Systèmes de Sécurité Incendie (SSI) certifiés comprenant des détecteurs de fumée, de chaleur et de flammes de grade industriel. Nos systèmes sont raccordés aux clapets coupe-feu, alarmes et trappes d'évacuation de fumée conformes aux normes NF S." },
    { q: "Proposez-vous des alarmes anti-intrusion connectées ?", a: "Tout à fait. Nous concevons des réseaux complets de détection intrusion avec capteurs volumétriques et périmétriques de pointe. Ils intègrent une levée de doute vidéo instantanée et peuvent être reliés à un centre de télésurveillance pour un processus dissuasif actif." },
    { q: "Comment fonctionne votre système de contrôle d'accès ?", a: "Nous déployons des solutions d'accès physiques centralisées : lecteurs de badges RFID, claviers à codes ou terminaux biométriques. Vous pilotez en temps réel les autorisations de vos collaborateurs, visualisez l'historique complet de tous les passages et gérez les plannings horaires de sécurité." },
    { q: "Puis-je surveiller mes caméras à distance ?", a: "Oui, tous nos dispositifs de vidéosurveillance haute définition sont reliés à une centrale de stockage (NVR). Vous accédez au flux vidéo en direct et aux enregistrements historiques à tout moment depuis votre ordinateur ou via notre application smartphone sécurisée." },
    { q: "Vos systèmes de sécurité respectent-ils la protection des données ?", a: "Absolument. Nos installations de vidéosurveillance et de contrôle d'accès sont paramétrées pour respecter les directives de la CNIL et du RGPD, notamment en ce qui concerne la durée de conservation réglementaire des images et le droit d'accès des personnes." },
  ],
  recharge: [
    { q: "Êtes-vous certifiés pour l'installation de bornes de recharge pour véhicules électriques ?", a: "Oui, RAN ELECTRIC détient la certification Qualifelec IRVE, obligatoire en France pour garantir la sécurité et la conformité des infrastructures de recharge de véhicules électriques. Cette certification vous rend également éligible aux subventions (programme ADVENIR) et avantages fiscaux." },
    { q: "Quelle est la puissance des bornes que vous installez ?", a: "Nous installons des bornes de recharge AC (courant alternatif) de 7.4 kW à 22 kW pour les entreprises et parkings de bureaux, ainsi que des chargeurs rapides DC (courant continu) allant jusqu'à 150 kW pour les flottes professionnelles ou les charges éclairs." },
    { q: "Comment gérez-vous l'impact de la charge sur la consommation du bâtiment ?", a: "Nous intégrons un délestage dynamique intelligent. La borne de recharge ajuste sa puissance de charge en temps réel en fonction de la consommation instantanée du reste de votre bâtiment afin de préserver la puissance globale et éviter toute surtension électrique." },
    { q: "Est-il possible de facturer les utilisateurs de la borne ?", a: "Oui, nos bornes connectées intègrent des protocoles standard (comme l'OCPP) permettant de s'interfacer avec des progiciels de supervision tiers. Vous pouvez ainsi suivre précisément la consommation par collaborateur, mettre en place une facturation ou gérer l'accès RFID." },
    { q: "Quel est le délai moyen de déploiement d'une infrastructure de recharge ?", a: "Le délai varie généralement de 2 à 5 jours selon la complexité du raccordement au TGBT existant, la distance de câblage et la nécessité de réaliser des travaux de voirie ou de génie civil légers." },
  ],
};

interface FaqSectionProps {
  onContactClick?: () => void;
}

export const FaqSection = ({ onContactClick }: FaqSectionProps) => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("general");
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Reset/empty item refs array when category changes to repopulate on map
  useEffect(() => {
    itemRefs.current = [];
  }, [activeCategory]);

  // Track cursor on every accordion item independently
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      itemRefs.current.forEach((item) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        item.style.setProperty("--spot-x", `${x}px`);
        item.style.setProperty("--spot-y", `${y}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [activeCategory]);

  return (
    <section id="faq" className="relative w-full bg-background py-20 sm:py-24 border-t border-white/5">
      {/* Background radial soft light to match the theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-[1080px] px-4 sm:px-6 relative z-10">
        
        {/* Header - two-column on lg */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-2xl space-y-4">
            <FadeUp delay={0.1}>
              <div className="inline-flex items-center gap-2 rounded-full bg-landing-surface border border-white/10 px-3.5 py-1 text-xs text-foreground/80 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-foreground/70" />
                <span>FAQ</span>
              </div>
            </FadeUp>
            
            <FadeUp delay={0.15}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading italic font-light tracking-[-0.02em] leading-[1.05] text-foreground">
                Des réponses aux questions <br className="hidden sm:block" /> qui reviennent le plus souvent.
              </h2>
            </FadeUp>
          </div>

          <div className="lg:max-w-sm">
            <FadeUp delay={0.2}>
              <p className="text-sm sm:text-base text-foreground/60 font-sans font-light leading-relaxed">
                Découvrez comment fonctionne RAN ELECTRIC, ce que couvrent nos interventions de courants forts et faibles, et comment se déroulent nos chantiers d'électricité et de sécurité.
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Body grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column */}
          <div className="flex flex-col gap-6 lg:h-full justify-between">
            {/* Categories */}
            <div className="lg:flex-grow">
              <SpotlightBorder
                radius="2xl"
                size={280}
                intensity={0.2}
                className="flex flex-col p-2.5 bg-[#050505] border border-white/5 lg:sticky lg:top-24 gap-1.5"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.key;
                  return (
                    <SpotlightBorder
                      key={cat.key}
                      as="button"
                      radius="full"
                      size={200}
                      intensity={0.3}
                      onClick={() => setActiveCategory(cat.key)}
                      className={cn(
                        "w-full text-center px-4 py-2.5 text-xs transition-all duration-300 font-sans tracking-wide cursor-pointer",
                        isActive
                          ? "bg-landing-surface border border-white/10 text-foreground font-medium"
                          : "border border-transparent text-foreground/50 hover:text-foreground"
                      )}
                    >
                      {cat.label}
                    </SpotlightBorder>
                  );
                })}
              </SpotlightBorder>
            </div>

            {/* "Got Questions" card */}
            <div className="lg:mt-auto">
              <SpotlightBorder
                radius="2xl"
                size={360}
                intensity={0.2}
                className="p-2.5 bg-[#050505] border border-white/5"
              >
                <SpotlightBorder
                  radius="2xl"
                  size={260}
                  intensity={0.4}
                  className="border border-white/10 bg-landing-surface p-6"
                >
                  <h3 className="text-lg font-heading italic text-foreground">Une question particulière ?</h3>
                  <p className="mt-2 text-xs text-foreground/60 leading-relaxed font-sans font-light">
                    Notre équipe d'électriciens et chargés d'affaires est à votre entière disposition pour vous conseiller et vous accompagner sur vos projets de sécurité ou d'énergie.
                  </p>
                  <button
                    onClick={onContactClick}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs text-foreground hover:text-foreground/80 font-medium transition-all cursor-pointer bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl"
                  >
                    Contactez-nous <span aria-hidden="true">→</span>
                  </button>
                </SpotlightBorder>
              </SpotlightBorder>
            </div>
          </div>

          {/* Right Column (Accordion) */}
          <div className="flex flex-col h-full justify-start">
            <SpotlightBorder
              radius="2xl"
              size={360}
              intensity={0.2}
              className="p-2.5 bg-[#050505] border border-white/5 h-full"
            >
              <Accordion
                type="single"
                collapsible
                className="flex flex-col gap-3 w-full"
                key={activeCategory} // Force collapse/re-mount when category changes
              >
                {faqs[activeCategory].map((faq, idx) => (
                  <FadeUp delay={0.1 * idx} key={`${activeCategory}-${idx}`}>
                    <AccordionItem
                      value={`${activeCategory}-${idx}`}
                      // @ts-ignore
                      ref={(el) => {
                        if (el) itemRefs.current[idx] = el as HTMLDivElement;
                      }}
                      className="group"
                    >
                      {/* Inner Spotlight element inside card overlay */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-2xl z-10"
                        style={spotlightMaskStyle(260, 0.35)}
                      />
                      
                      <AccordionTrigger className="relative z-20">
                        <span className="flex-1 pr-4 font-sans text-xs sm:text-sm md:text-base font-normal text-white/90 group-hover:text-white transition-colors">
                          {faq.q}
                        </span>
                        
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-foreground/70 transition-transform duration-300 group-data-[state=open]:rotate-180 group-hover:bg-white/10">
                          <MIcon name="expand_more" size={16} />
                        </div>
                      </AccordionTrigger>

                      <AccordionContent className="relative z-20">
                        <p className="font-sans font-light leading-relaxed text-xs sm:text-sm text-foreground/60">
                          {faq.a}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  </FadeUp>
                ))}
              </Accordion>
            </SpotlightBorder>
          </div>

        </div>

      </div>
    </section>
  );
};
