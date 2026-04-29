// ═══════════════════════════════════════════════════════════
// Traductions FR/EN — Template Commercial Intralys
// ═══════════════════════════════════════════════════════════
// SWAP: Adapter les textes pour chaque nouveau client commercial.
// Toutes les chaînes visibles sont ici — AUCUN texte hardcodé dans les composants.
// ═══════════════════════════════════════════════════════════

export type Language = "fr" | "en";

export const translations = {
  // ── Navbar ────────────────────────────────────────────
  navbar: {
    services: { fr: "Services", en: "Services" },
    approach: { fr: "Mon Approche", en: "My Approach" },
    process: { fr: "Processus", en: "Process" },
    elev8: { fr: "Elev8", en: "Elev8" },
    simulator: { fr: "Simulateur", en: "Simulator" },
    contact: { fr: "Contact", en: "Contact" },
    event: { fr: "Événement", en: "Event" },
    subscribe: { fr: "S'inscrire", en: "Register" },
  },

  // ── Hero ──────────────────────────────────────────────
  hero: {
    badge: { fr: "COURTAGE HYPOTHÉCAIRE COMMERCIAL", en: "COMMERCIAL MORTGAGE BROKERAGE" },
    title: {
      fr: "L'EXCELLENCE EN FINANCEMENT COMMERCIAL",
      en: "EXCELLENCE IN COMMERCIAL FINANCING",
    },
    subtitle: {
      fr: "Quand votre projet mérite plus qu'un simple financement.",
      en: "When your project deserves more than just financing.",
    },
    description: {
      fr: "Structures sur mesure, négociations d'expert, résultats garantis.",
      en: "Custom structures, expert negotiations, guaranteed results.",
    },
    // SWAP: Mots alternés dans l'animation de frappe
    typingWords: {
      fr: ["COMMERCIAL", "STRATÉGIQUE", "PERFORMANT", "INSTITUTIONNEL"],
      en: ["COMMERCIAL", "STRATEGIC", "HIGH-PERFORMANCE", "INSTITUTIONAL"],
    },
  },

  // ── Value Cards ───────────────────────────────────────
  valueCards: {
    badge: { fr: "POURQUOI NOUS CHOISIR", en: "WHY CHOOSE US" },
    title: { fr: "VOTRE AVANTAGE COMPÉTITIF", en: "YOUR COMPETITIVE ADVANTAGE" },
    cards: {
      fr: [
        {
          title: "RÉSEAU EXCLUSIF",
          description: "Accès direct à un réseau de prêteurs institutionnels et privés inaccessibles au grand public.",
          icon: "network",
        },
        {
          title: "EXPERTISE RECONNUE",
          description: "Plus de 15 ans d'expérience en financement commercial avec un taux d'approbation de 95%.",
          icon: "award",
        },
        {
          title: "RÉSULTATS GARANTIS",
          description: "Des structures de financement sur mesure qui maximisent votre rendement et minimisent vos coûts.",
          icon: "target",
        },
      ],
      en: [
        {
          title: "EXCLUSIVE NETWORK",
          description: "Direct access to a network of institutional and private lenders unavailable to the general public.",
          icon: "network",
        },
        {
          title: "RECOGNIZED EXPERTISE",
          description: "Over 15 years of commercial financing experience with a 95% approval rate.",
          icon: "award",
        },
        {
          title: "GUARANTEED RESULTS",
          description: "Custom financing structures that maximize your returns and minimize your costs.",
          icon: "target",
        },
      ],
    },
  },

  // ── Stats Bar ─────────────────────────────────────────
  statsBar: {
    territory: { fr: "Montréal", en: "Montreal" },
  },

  // ── Services (4 piliers) ──────────────────────────────
  services: {
    badge: { fr: "SERVICES", en: "SERVICES" },
    title: { fr: "SOLUTIONS SUR MESURE", en: "CUSTOM SOLUTIONS" },
    subtitle: {
      fr: "Solutions complètes pour tous vos besoins en financement commercial",
      en: "Complete solutions for all your commercial financing needs",
    },
    cta: { fr: "ME CONTACTER", en: "CONTACT ME" },
    items: {
      fr: [
        {
          title: "FINANCEMENT HYPOTHÉCAIRE COMMERCIAL",
          description: "Structures de financement sur mesure pour acquisitions, refinancements et développements avec négociation d'expert.",
          icon: "building",
        },
        {
          title: "OPTIMISATION DE PORTEFEUILLE",
          description: "Stratégies avancées de restructuration et d'optimisation pour maximiser la performance de vos actifs immobiliers.",
          icon: "chart",
        },
        {
          title: "ACCÈS AUX PRÊTEURS INSTITUTIONNELS",
          description: "Réseau exclusif de prêteurs institutionnels et privés pour des solutions de financement inaccessibles au grand public.",
          icon: "landmark",
        },
        {
          title: "DÉVELOPPEMENT & CONSTRUCTION",
          description: "Financement spécialisé pour projets de développement, construction et conversion avec structures créatives.",
          icon: "crane",
        },
      ],
      en: [
        {
          title: "COMMERCIAL MORTGAGE FINANCING",
          description: "Custom financing structures for acquisitions, refinancing and developments with expert negotiation.",
          icon: "building",
        },
        {
          title: "PORTFOLIO OPTIMIZATION",
          description: "Advanced restructuring and optimization strategies to maximize the performance of your real estate assets.",
          icon: "chart",
        },
        {
          title: "INSTITUTIONAL LENDER ACCESS",
          description: "Exclusive network of institutional and private lenders for financing solutions unavailable to the public.",
          icon: "landmark",
        },
        {
          title: "DEVELOPMENT & CONSTRUCTION",
          description: "Specialized financing for development, construction and conversion projects with creative structures.",
          icon: "crane",
        },
      ],
    },
  },

  // ── Elev8 Event ───────────────────────────────────────
  elev8Event: {
    badge: { fr: "ÉVÉNEMENT", en: "EVENT" },
    title: { fr: "APPRENDRE. CONNECTER. RÉUSSIR.", en: "LEARN. CONNECT. SUCCEED." },
    subtitle: {
      fr: "Rejoignez-nous pour une journée exclusive de formation et de réseautage en immobilier commercial.",
      en: "Join us for an exclusive day of training and networking in commercial real estate.",
    },
    cta: { fr: "S'INSCRIRE À L'ÉVÉNEMENT", en: "REGISTER FOR THE EVENT" },
    countdown: {
      days: { fr: "JOURS", en: "DAYS" },
      hours: { fr: "HEURES", en: "HOURS" },
      minutes: { fr: "MIN", en: "MIN" },
      seconds: { fr: "SEC", en: "SEC" },
    },
    // SWAP: Date de l'événement (format ISO)
    eventDate: "2025-09-20T09:00:00",
  },

  // ── Podcast ───────────────────────────────────────────
  podcast: {
    badge: { fr: "PODCAST", en: "PODCAST" },
    title: { fr: "INSIGHTS EXCLUSIFS", en: "EXCLUSIVE INSIGHTS" },
    subtitle: {
      fr: "Écoutez nos analyses et stratégies pour réussir en immobilier commercial.",
      en: "Listen to our analyses and strategies for success in commercial real estate.",
    },
    cta: { fr: "ÉCOUTER LE PODCAST", en: "LISTEN TO PODCAST" },
  },

  // ── Process ───────────────────────────────────────────
  process: {
    badge: { fr: "PROCESSUS", en: "PROCESS" },
    title: { fr: "NOTRE MÉTHODOLOGIE", en: "OUR METHODOLOGY" },
    subtitle: {
      fr: "Un processus éprouvé qui maximise vos chances de succès",
      en: "A proven process that maximizes your chances of success",
    },
    steps: {
      fr: [
        { number: "01", title: "DIAGNOSTIC", description: "Analyse approfondie de votre projet, vos objectifs financiers et votre situation actuelle." },
        { number: "02", title: "STRUCTURE", description: "Conception d'une structure de financement optimale adaptée à vos besoins spécifiques." },
        { number: "03", title: "NÉGOCIATION", description: "Mise en concurrence des prêteurs pour obtenir les meilleures conditions du marché." },
        { number: "04", title: "CLÔTURE", description: "Accompagnement complet jusqu'à la signature finale et le décaissement des fonds." },
      ],
      en: [
        { number: "01", title: "DIAGNOSTIC", description: "In-depth analysis of your project, financial goals and current situation." },
        { number: "02", title: "STRUCTURE", description: "Design of an optimal financing structure tailored to your specific needs." },
        { number: "03", title: "NEGOTIATION", description: "Competitive bidding among lenders to obtain the best market conditions." },
        { number: "04", title: "CLOSING", description: "Complete support through final signature and fund disbursement." },
      ],
    },
  },

  // ── About (Mon Approche) ──────────────────────────────
  about: {
    badge: { fr: "MON APPROCHE", en: "MY APPROACH" },
    title: {
      fr: "UNE VISION STRATÉGIQUE",
      en: "A STRATEGIC VISION",
    },
    description: {
      fr: "Chaque projet commercial est unique. Mon approche combine une compréhension profonde du marché avec un réseau exclusif de prêteurs pour structurer le financement optimal pour votre situation.",
      en: "Every commercial project is unique. My approach combines a deep understanding of the market with an exclusive network of lenders to structure the optimal financing for your situation.",
    },
    features: {
      fr: [
        { title: "Analyse sur mesure", description: "Chaque dossier est étudié individuellement pour identifier la meilleure structure." },
        { title: "Accès privilégié", description: "Relations directes avec les décideurs des principales institutions financières." },
        { title: "Négociation agressive", description: "Mise en concurrence systématique pour obtenir les meilleures conditions." },
        { title: "Accompagnement complet", description: "Du premier appel jusqu'au décaissement — un seul interlocuteur." },
      ],
      en: [
        { title: "Custom analysis", description: "Each file is individually studied to identify the best structure." },
        { title: "Privileged access", description: "Direct relationships with decision-makers at major financial institutions." },
        { title: "Aggressive negotiation", description: "Systematic competitive bidding to obtain the best conditions." },
        { title: "Full support", description: "From the first call to disbursement — a single point of contact." },
      ],
    },
  },

  // ── Elev8 Academy ─────────────────────────────────────
  elev8Academy: {
    badge: { fr: "FORMATION", en: "TRAINING" },
    title: { fr: "INVESTIR SANS MISE DE FONDS", en: "INVEST WITH NO DOWN PAYMENT" },
    subtitle: {
      fr: "Découvrez les stratégies avancées de financement créatif qui permettent aux investisseurs avertis de bâtir leur portefeuille immobilier sans capital initial.",
      en: "Discover advanced creative financing strategies that allow savvy investors to build their real estate portfolio without initial capital.",
    },
    features: {
      fr: ["Financement créatif 101", "Stratégies d'effet de levier", "Études de cas réels", "Mentorat personnalisé"],
      en: ["Creative financing 101", "Leverage strategies", "Real case studies", "Personalized mentoring"],
    },
    cta: { fr: "DÉCOUVRIR L'ACADEMY", en: "DISCOVER THE ACADEMY" },
  },

  // ── Calculator ────────────────────────────────────────
  calculator: {
    badge: { fr: "SIMULATEUR", en: "SIMULATOR" },
    title: {
      fr: "SIMULATEUR HYPOTHÉCAIRE COMMERCIAL",
      en: "COMMERCIAL MORTGAGE SIMULATOR",
    },
    subtitle: {
      fr: "Estimez vos paiements mensuels et la ventilation des coûts pour votre projet commercial.",
      en: "Estimate your monthly payments and cost breakdown for your commercial project.",
    },
    labels: {
      price: { fr: "Prix de la propriété", en: "Property price" },
      downPayment: { fr: "Mise de fonds", en: "Down payment" },
      rate: { fr: "Taux d'intérêt", en: "Interest rate" },
      amortization: { fr: "Amortissement", en: "Amortization" },
      propertyTax: { fr: "Taxes foncières (annuel)", en: "Property tax (annual)" },
      insurance: { fr: "Assurance (annuel)", en: "Insurance (annual)" },
      years: { fr: "ans", en: "years" },
    },
    results: {
      monthly: { fr: "Paiement mensuel", en: "Monthly payment" },
      mortgage: { fr: "Hypothèque", en: "Mortgage" },
      taxes: { fr: "Taxes", en: "Taxes" },
      insurance: { fr: "Assurance", en: "Insurance" },
      total: { fr: "Total mensuel", en: "Total monthly" },
      breakdown: { fr: "Ventilation des coûts", en: "Cost breakdown" },
    },
    cta: { fr: "DISCUTER DE MON PROJET", en: "DISCUSS MY PROJECT" },
  },

  // ── Free Consultation ─────────────────────────────────
  freeConsultation: {
    badge: { fr: "CONSULTATION", en: "CONSULTATION" },
    title: {
      fr: "VOTRE PREMIÈRE CONSULTATION EST GRATUITE",
      en: "YOUR FIRST CONSULTATION IS FREE",
    },
    subtitle: {
      fr: "Chaque projet est unique. Discutons de vos objectifs et explorons ensemble les meilleures solutions de financement pour concrétiser votre vision.",
      en: "Every project is unique. Let's discuss your goals and explore together the best financing solutions to bring your vision to life.",
    },
    badges: {
      fr: ["Gratuit", "Sans engagement", "Confidentiel"],
      en: ["Free", "No commitment", "Confidential"],
    },
    ctaEmail: { fr: "ÉCRIRE UN COURRIEL", en: "SEND AN EMAIL" },
    ctaPhone: { fr: "APPELER MAINTENANT", en: "CALL NOW" },
  },

  // ── Lead Form ─────────────────────────────────────────
  leadForm: {
    badge: { fr: "CONTACT", en: "CONTACT" },
    title: { fr: "Évaluons votre projet.", en: "Let's evaluate your project." },
    fields: {
      name: { fr: "Nom complet", en: "Full name", placeholder: { fr: "Jean-Pierre Tremblay", en: "John Smith" } },
      email: { fr: "Courriel", en: "Email", placeholder: { fr: "jean@entreprise.com", en: "john@company.com" } },
      phone: { fr: "Téléphone", en: "Phone", placeholder: { fr: "(514) 555-1234", en: "(514) 555-1234" } },
      projectType: {
        fr: "Type de projet",
        en: "Project type",
        options: {
          fr: ["Acquisition", "Refinancement", "Développement", "Construction", "Multi-résidentiel", "Autre"],
          en: ["Acquisition", "Refinancing", "Development", "Construction", "Multi-residential", "Other"],
        },
      },
      amount: {
        fr: "Montant estimé",
        en: "Estimated amount",
        options: {
          fr: ["500K$ – 1M$", "1M$ – 5M$", "5M$ – 10M$", "10M$ – 25M$", "25M$ – 50M$", "50M$+"],
          en: ["$500K – $1M", "$1M – $5M", "$5M – $10M", "$10M – $25M", "$25M – $50M", "$50M+"],
        },
      },
      message: { fr: "Décrivez votre projet (optionnel)", en: "Describe your project (optional)" },
    },
    submit: { fr: "ÉVALUER MON PROJET", en: "EVALUATE MY PROJECT" },
    disclaimer: {
      fr: "Réponse personnelle dans les 24h. Vos informations restent confidentielles.",
      en: "Personal response within 24h. Your information remains confidential.",
    },
    success: {
      fr: "Merci ! Votre demande a été envoyée avec succès.",
      en: "Thank you! Your request has been sent successfully.",
    },
    error: {
      fr: "Une erreur est survenue. Veuillez réessayer.",
      en: "An error occurred. Please try again.",
    },
    required: { fr: "requis", en: "required" },
  },

  // ── Footer ────────────────────────────────────────────
  footer: {
    description: {
      fr: "Financement commercial d'exception, exécuté avec rigueur et professionnalisme. L'expertise qui transforme vos projets en succès.",
      en: "Exceptional commercial financing, executed with rigor and professionalism. The expertise that transforms your projects into success.",
    },
    sections: {
      services: { fr: "SERVICES", en: "SERVICES" },
      contact: { fr: "CONTACT", en: "CONTACT" },
      links: { fr: "LIENS UTILES", en: "USEFUL LINKS" },
      follow: { fr: "SUIVEZ-NOUS", en: "FOLLOW US" },
    },
    legal: { fr: "Mentions légales", en: "Legal notice" },
    privacy: { fr: "Confidentialité", en: "Privacy" },
    madeIn: { fr: "Conçu avec passion à Montréal", en: "Crafted with passion in Montreal" },
  },

  // ── Exit Intent ───────────────────────────────────────
  exitIntent: {
    title: { fr: "Avant de partir...", en: "Before you go..." },
    subtitle: {
      fr: "Obtenez votre évaluation gratuite de projet en 30 secondes. Aucun engagement.",
      en: "Get your free project evaluation in 30 seconds. No commitment.",
    },
    ctaCall: { fr: "ou appelez directement le", en: "or call directly at" },
  },

  // ── Page Merci ────────────────────────────────────────
  merci: {
    title: { fr: "Merci !", en: "Thank you!" },
    subtitle: {
      fr: "Votre demande a été reçue avec succès.",
      en: "Your request has been successfully received.",
    },
    description: {
      fr: "Un membre de notre équipe vous contactera dans les 24 prochaines heures pour discuter de votre projet.",
      en: "A member of our team will contact you within the next 24 hours to discuss your project.",
    },
    ctaBack: { fr: "Retour à l'accueil", en: "Back to home" },
  },
} as const;
