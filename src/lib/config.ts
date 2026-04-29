// ═══════════════════════════════════════════════════════════
// Configuration client — FICHIER UNIQUE À MODIFIER PAR CLIENT
// ═══════════════════════════════════════════════════════════
// SWAP: Pour un nouveau client commercial, modifier TOUTES les valeurs
// ci-dessous + translations.ts + les assets photos/logos.
// Chercher "SWAP" pour trouver les zones à modifier.
// ═══════════════════════════════════════════════════════════

export const clientConfig = {
  // SWAP: Nom complet du courtier
  name: "NOM DU COURTIER",
  title: {
    fr: "Courtier hypothécaire commercial",
    en: "Commercial Mortgage Broker",
  },

  // ── Contact ───────────────────────────────────────────
  phone: {
    display: "(514) 000-0000",   // Format affiché
    raw: "5140000000",           // Format pour tel:
  },
  // SWAP: Email professionnel du courtier
  email: "expert@courtier.com",

  // ── Adresse ───────────────────────────────────────────
  address: {
    street: "123 Rue Exemple, Suite 100",
    city: "Montréal",
    region: "Montréal",
    province: "QC",
    postalCode: "H0H 0H0",
    country: "CA",
  },

  // ── Territoire (badge Hero) ───────────────────────────
  territory: "MONTRÉAL | QUÉBEC",
  territoryLabel: "Québec",

  // SWAP: Réseaux sociaux du courtier (null = ne pas afficher)
  socials: {
    instagram: {
      url: "https://www.instagram.com/COURTIER/",
      handle: "@COURTIER",
    },
    facebook: {
      url: "https://www.facebook.com/COURTIER/",
    },
    linkedin: {
      url: "https://www.linkedin.com/in/COURTIER/",
    },
    tiktok: null as string | null, // null = ne pas afficher
  },

  // ── Statistiques Hero ─────────────────────────────────
  // SWAP: Adapter selon le profil du courtier
  stats: {
    amount: { value: "500M$", label: { fr: "financés", en: "funded" } },
    approval: { value: "95%", label: { fr: "approbation", en: "approval rate" } },
    speed: { value: "30", unit: { fr: "jours", en: "days" }, label: { fr: "délai moyen", en: "avg. turnaround" } },
    clients: { value: "1000+", label: { fr: "projets", en: "projects" } },
  },

  // ── URLs externes (optionnel — null = section masquée) ──
  // SWAP: Remplir selon le client
  externalUrls: {
    event: "https://elev82025.ca" as string | null,           // Événement — null = pas de section
    academy: "https://elev8academie.ca" as string | null,     // Formation — null = pas de section
    podcast: null as string | null,                            // Spotify embed URL — null = pas de section
    youtube: null as string | null,                            // Vidéo YouTube — null = pas de section
  },

  // ── CTA principal ─────────────────────────────────────
  cta: {
    main: { fr: "ÉVALUER MON PROJET", en: "EVALUATE MY PROJECT" },
    secondary: { fr: "CONSULTATION", en: "CONSULTATION" },
    phone: { fr: "CONSULTATION RAPIDE", en: "QUICK CONSULTATION" },
  },

  // ── Page Merci ────────────────────────────────────────
  merci: {
    callbackDelay: {
      fr: "dans les 24 prochaines heures",
      en: "within the next 24 hours",
    },
  },

  // SWAP: URL du site déployé
  siteUrl: "https://NOM-CLIENT.intralysqc.workers.dev",

  // ── Email notification courtier (worker.ts) ───────────
  // SWAP: Nom du courtier dans l'email + domaine Resend
  emailFrom: "NOM DU COURTIER <onboarding@resend.dev>",
} as const;

// ── Types exportés ──────────────────────────────────────
export type ClientConfig = typeof clientConfig;
