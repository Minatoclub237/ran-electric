import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin } from "lucide-react";

const COLUMNS = [
  {
    title: "Services",
    links: ["Électricité générale", "Sécurité & domotique", "Vidéosurveillance", "Bornes de recharge"],
  },
  {
    title: "Entreprise",
    links: ["À propos", "Nos réalisations", "Comment ça marche", "Carrières"],
  },
  {
    title: "Ressources",
    links: ["FAQ", "Nos partenaires", "Zones d'intervention", "Mentions légales"],
  },
];

const SOCIALS = [
  { Icon: Instagram, label: "Instagram" },
  { Icon: Linkedin, label: "LinkedIn" },
  { Icon: Facebook, label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="site-footer relative w-full overflow-hidden border-t border-white/10 px-6 md:px-16 lg:px-24 pt-16 pb-8">
      <div className="pointer-events-none absolute -top-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-8">
          {/* Brand */}
          <div className="space-y-5">
            <a href="#hero-section" onClick={(e) => { e.preventDefault(); document.getElementById('hero-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="flex items-center gap-2.5 w-fit group">
              <img src="/logo-mark.webp" alt="Ran Electric" width={40} height={40}
                className="h-10 w-10 rounded-[10px] object-cover shadow-[0_2px_10px_rgba(0,0,0,0.4)] ring-1 ring-white/10 transition-transform group-hover:-translate-y-0.5" />
              <span className="text-xl font-body font-semibold tracking-tight text-white">Ran Electric</span>
            </a>
            <p className="text-sm text-white/55 font-body font-light leading-relaxed max-w-xs">
              Sous-traitance spécialisée en électricité générale, sécurité et bornes de recharge, en Alsace et partout en France.
            </p>
            <div className="space-y-2.5 pt-1">
              <a href="mailto:contact@ran-electric.fr" className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors font-body">
                <Mail className="h-3.5 w-3.5 text-violet-300" /> contact@ran-electric.fr
              </a>
              <a href="tel:+33389000000" className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors font-body">
                <Phone className="h-3.5 w-3.5 text-violet-300" /> +33 (0)3 89 00 00 00
              </a>
              <span className="flex items-center gap-2.5 text-sm text-white/60 font-body">
                <MapPin className="h-3.5 w-3.5 text-violet-300" /> Mulhouse, Haut-Rhin (68)
              </span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {SOCIALS.map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs uppercase tracking-widest text-white/40 font-body font-medium mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/60 hover:text-white transition-colors font-body">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 font-body">© 2026 Ran Electric. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors font-body">Mentions légales</a>
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors font-body">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
