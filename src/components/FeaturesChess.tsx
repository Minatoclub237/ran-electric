import { ArrowUpRight, Sparkles } from "lucide-react";

export interface FeatureItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  metrics: { label: string; value: string }[];
}

const FEATURES_DATA: FeatureItem[] = [
  {
    id: "chemin-de-cable",
    title: "Chemin de câble CFO CFA",
    category: "Infrastructure",
    imageUrl: "/services/chemin-de-cable.webp",
    shortDescription: "Installation et structuration de chemins de câbles robustes pour courants forts et faibles.",
    longDescription: "RAN ELECTRIC réalise la pose chemin de câble pour courant fort et courant faible en tertiaire comme sur des sites industriels. Le chemin de câbles est un système de support utilisé pour protéger et gérer les fils et câbles électriques. Il est composé de différents matériaux tels que l’acier, l’aluminium ou la fibre de verre et peut être personnalisé pour répondre aux exigences spécifiques de l’industrie. L’installation du chemin de câbles doit être effectuée par des électriciens agréés et expérimentés qui connaissent l’ensemble des spécificités.",
    benefits: [
      "Tracé rigoureux et normé (NF C 15-100)",
      "Séparation physique parfaite entre courants forts (CFO) et faibles (CFA)",
      "Facilité d'évolution pour l'intégration de nouveaux équipements"
    ],
    metrics: [
      { label: "Sécurité", value: "Norme NF" },
      { label: "Capacité", value: "Haute Résistance" }
    ]
  },
  {
    id: "tirage-de-cable",
    title: "Tirage de câbles CFO - CFA",
    category: "Réseaux & Câblage",
    imageUrl: "/services/tirage-de-cable.webp",
    shortDescription: "Tirage et raccordement de câbles électriques et de communication haute performance.",
    longDescription: "RAN ELECTRIC réalise le tirage de câbles pour courant fort et courant faible sur vos chantiers. Ce service est disponible pour les différents types de câbles, notamment des câbles d’alimentation électrique, des câbles de données et des câbles de communication. L’objectif est de garantir que les câbles sont correctement installés et connectés à leurs systèmes respectifs, afin qu’ils puissent fonctionner efficacement et en toute sécurité. Ce service est complémentaire à la pose de chemin de câble.",
    benefits: [
      "Repérage systématique et étiquetage précis de chaque câble",
      "Conducteurs à haute conductivité thermique et électrique",
      "Tests systématiques de continuité et de réflectométrie sur site"
    ],
    metrics: [
      { label: "Vitesse Pose", value: "Déploiement Optimisé" },
      { label: "Fiabilité Liaison", value: "99.9% Certifiée" }
    ]
  },
  {
    id: "tertiaire",
    title: "Tertiaire",
    category: "Électricité Générale",
    imageUrl: "/services/tertiaire.webp",
    shortDescription: "Solutions électriques complètes et sur mesure pour bureaux, commerces et bâtiments tertiaires.",
    longDescription: "L’installation électrique dans le tertiaire se caractérise par une alimentation soit en monophasé ou en triphasé, avec une configuration de tableau électrique propre et un matériel électrique spécifique. La réglementation est également différente de celle qui encadre l’électricité résidentielle, tout particulièrement en ce qui concerne les éclairages.",
    benefits: [
      "Optimisation de la consommation énergétique globale du bâtiment",
      "Espaces de travail modulables et prises adaptées",
      "Systèmes d'alimentation sans coupure pour serveurs et postes critiques"
    ],
    metrics: [
      { label: "Économies Énergie", value: "Jusqu'à -30%" },
      { label: "Disponibilité", value: "24h / 7j Non-Stop" }
    ]
  },
  {
    id: "intrusion",
    title: "Intrusion",
    category: "Sécurité",
    imageUrl: "/services/intrusion.webp",
    shortDescription: "Systèmes de détection d'intrusion de pointe pour protéger vos locaux professionnels et industriels.",
    longDescription: "Conception et réalisation d’un système de détection d’intrusion par RAN ELECTRIC. Un système de détection intrusion consiste à déceler toute présence anormale, et à réagir dès qu’une présence indésirable est effective. Selon vos besoins, la détection intrusion peut suivre un processus dissuasif, ou être relié à un centre de surveillance.",
    benefits: [
      "Détection précoce des menaces avec filtres anti-fausses alertes",
      "Levée de doute vidéo instantanée intégrée",
      "Liaison cryptée et directe avec les services de télésurveillance"
    ],
    metrics: [
      { label: "Réaction Alerte", value: "< 1 seconde" },
      { label: "Zone de Couverture", value: "Périmètre Complet" }
    ]
  },
  {
    id: "controle-dacces",
    title: "Contrôle d'accès",
    category: "Sécurité",
    imageUrl: "/services/controle-dacces.webp",
    shortDescription: "Gestion intelligente des flux de personnes et restriction d'accès aux zones sensibles.",
    longDescription: "Ran Electric vous propose la réalisation de l’installation d’un système de contrôle d’accès dans votre entreprise.",
    benefits: [
      "Gestion centralisée des profils d'utilisateurs et plannings horaires",
      "Historique complet et traçabilité de tous les passages",
      "Compatibilité multi-technologies (smartphones, cartes RFID, badges)"
    ],
    metrics: [
      { label: "Authentification", value: "< 200ms" },
      { label: "Utilisateurs Max", value: "Illimité" }
    ]
  },
  {
    id: "incendie",
    title: "Incendie",
    category: "Sécurité & Protection",
    imageUrl: "/services/incendie.webp",
    shortDescription: "Systèmes de Détection Incendie (SDI) certifiés pour la protection des vies et des biens.",
    longDescription: "La mise en œuvre d’équipements de détection, d’alarme et de protection incendie s’inscrit dans un SSI ou Système de Sécurité Incendie. Un SSI est conçu pour détecter et traiter toute information relative à la survenance d’un incendie, afin de déclencher les actions de mise en sécurité qui en découlent. RAN ELECTRIC met son expérience en détection incendie à votre disposition.",
    benefits: [
      "Conformité réglementaire absolue pour les ERP et ERT",
      "Détection multi-critères ultra-fiable limitant les fausses alertes",
      "Raccordement direct aux clapets coupe-feu, trappes de désenfumage et alarmes"
    ],
    metrics: [
      { label: "Certification", value: "Normes NF S" },
      { label: "Fiabilité Capteur", value: "Grade Industriel" }
    ]
  },
  {
    id: "cameras",
    title: "Caméras",
    category: "Vidéosurveillance",
    imageUrl: "/services/cameras.webp",
    shortDescription: "Surveillance vidéo haute définition intelligente avec analyse d'image par intelligence artificielle.",
    longDescription: "Le système de vidéosurveillance est un dispositif composé d’une ou plusieurs caméras de surveillance. Ces caméras sont reliées à une centrale qui permet de regarder les images à distance. Cela est possible depuis un ordinateur à domicile ou à tout instant depuis une application sur votre smartphone. Confiez votre projet à RAN ELECTRIC.",
    benefits: [
      "Résolution Ultra Haute Définition (4K / 8K) pour un niveau de détail inégalé",
      "Vision nocturne infrarouge active à longue portée",
      "Visualisation à distance sécurisée et instantanée sur smartphone ou tablette"
    ],
    metrics: [
      { label: "Définition Image", value: "Jusqu'à 8K Ultra HD" },
      { label: "Enregistrement", value: "NVR Raid Sécurisé" }
    ]
  },
  {
    id: "reserves-electriques",
    title: "Réserves électriques",
    category: "Énergie",
    imageUrl: "/services/reserves-electriques.webp",
    shortDescription: "Armoires et tableaux électriques intégrant des réserves de puissance pour vos besoins futurs.",
    longDescription: "La levée des réserves se déroule en plusieurs étapes. Une fois émises, les réserves doivent être transmises à l’entreprise responsable des travaux afin qu’elle puisse procéder à leur correction. Un suivi régulier est important pour s’assurer que les réserves sont bien levées. En effet, certains défauts peuvent nécessiter des interventions supplémentaires. L’entreprise ayant vos travaux d’électricité n’est pas en mesure de faire la levée des reservces ? Contactez RAN ELECTRIC",
    benefits: [
      "Évolutivité matérielle intégrée dès la phase de conception initiale",
      "Utilisation exclusive de composants de marques électriques premium",
      "Schémas électriques unifilaires complets et plans techniques fournis"
    ],
    metrics: [
      { label: "Marge Évolution", value: "+30% Recommandé" },
      { label: "Tension Service", value: "230V / 400V Triphasé" }
    ]
  },
  {
    id: "borne-de-recharge",
    title: "Borne de recharge",
    category: "Écomobilité",
    imageUrl: "/services/borne-de-recharge.webp",
    shortDescription: "Infrastructures de Recharge de Véhicules Électriques (IRVE) rapides, sécurisées et connectées.",
    longDescription: "La levée des réserves se déroule en plusieurs étapes. Une fois émises, les réserves doivent être transmises à l’entreprise responsable des travaux afin qu’elle puisse procéder à leur correction. Un suivi régulier est important pour s’assurer que les réserves sont bien levées. En effet, certains défauts peuvent nécessiter des interventions supplémentaires. L’entreprise ayant vos travaux d’électricité n’est pas en mesure de faire la levée des reservces ? Contactez RAN ELECTRIC",
    benefits: [
      "Certification Qualifelec IRVE garantissant une installation sécurisée",
      "Système de délestage dynamique intelligent pour préserver la puissance globale",
      "Logiciel de supervision intégré pour la facturation et le suivi de consommation"
    ],
    metrics: [
      { label: "Puissance Charge", value: "7.4kW à 150kW" },
      { label: "Compatibilité", value: "100% Multimarques" }
    ]
  }
];

interface FeaturesChessProps {
  onAction?: (feature: FeatureItem) => void;
}

const FeaturesChess = ({ onAction }: FeaturesChessProps) => {
  return (
    <section id="realisations" className="py-24 px-6 md:px-16 lg:px-24">
      {/* Section header */}
      <div className="text-center mb-20 max-w-2xl mx-auto">
        <span className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block mb-4">
          Nos Services & Équipements
        </span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
          Expertise technique. Clé en main.
        </h2>
        <p className="text-white/50 font-body font-light leading-relaxed text-sm md:text-base mt-6">
          Découvrez nos 9 domaines d'intervention et équipements de pointe. Cliquez sur n'importe quel service pour ouvrir sa documentation technique, ses normes de conformité et ses bénéfices détaillés.
        </p>
      </div>

      {/* 9 Widescreen Image Placeholders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {FEATURES_DATA.map((feature, idx) => (
          <div
            key={feature.id}
            onClick={() => onAction?.(feature)}
            className="group relative aspect-video rounded-2xl overflow-hidden liquid-glass border border-white/5 hover:border-white/20 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-1"
          >
            {/* Visual Media Image Element */}
            <img
              src={feature.imageUrl}
              alt={feature.title}
              className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-700 brightness-[0.8] group-hover:brightness-100"
              referrerPolicy="no-referrer"
            />

            {/* Premium Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 group-hover:via-black/30 transition-all duration-300" />

            {/* Info Reveal Circle Accent */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-12 w-12 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                <Sparkles className="h-4 w-4 text-indigo-300" />
              </div>
            </div>

            {/* Labels and Categories */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  <span className="text-[10px] font-body uppercase tracking-widest text-white/60">
                    {feature.category}
                  </span>
                </div>
                <h4 className="text-base font-heading italic text-white/95 leading-tight group-hover:text-white transition-colors font-medium">
                  {feature.title}
                </h4>
              </div>

              <div className="h-7 w-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 group-hover:text-white group-hover:bg-white/10 transition-colors">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Feature Index ID */}
            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-mono text-white/70 tracking-wider">
              N° 0{idx + 1}
            </div>

            {/* Info Trigger Badge */}
            <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-sm px-2 py-0.5 rounded text-[9px] font-mono text-white/95 uppercase tracking-wide">
              Voir détails
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesChess;
