# Intralys Template Commercial

> Template de landing page pour courtiers hypothécaires commerciaux.
> Fork architecturalement aligné avec `intralys-template` (résidentiel), mais avec un design et des composants 100% adaptés au métier commercial.

---

## Stack technique

| Outil | Usage |
|---|---|
| React 19 | UI — composants fonctionnels |
| TypeScript (strict) | Typage |
| Tailwind CSS v4 | Styles (oklch, `@theme inline`) |
| TanStack Router | Routing (code splitting) |
| Vite | Build + dev server |
| Bun | Runtime et packages |
| Cloudflare Workers | Worker unifié (API + assets) |
| Cloudflare D1 | Base de données SQLite (leads) |
| Resend | Notifications email |

---

## Démarrage rapide

```bash
# 1. Cloner le repo
git clone https://github.com/youcefinho/intralys-template-commercial.git mon-client
cd mon-client

# 2. Installer
bun install

# 3. Configurer
cp .env.example .env.local
# → Remplir VITE_CALENDLY_URL et VITE_GA4_ID

# 4. Développer
bun run dev

# 5. Build
bun run build   # 0 erreurs obligatoire

# 6. Tests
bun run test    # Tous doivent passer
```

---

## Structure

```
src/
├── components/
│   ├── landing/     ← 20 composants (Hero, Navbar, Calculator, etc.)
│   └── ui/          ← 2 composants Radix (Accordion, Sonner)
├── hooks/           ← useScrollReveal, useIsMobile
├── lib/
│   ├── config.ts        ← DONNÉES CLIENT (SWAP principal)
│   ├── translations.ts  ← Traductions FR/EN (14 sections)
│   ├── LanguageContext.tsx ← Provider i18n
│   ├── analytics.ts     ← GA4 tracking
│   ├── calendly.ts      ← Calendly popup + lead capture
│   └── utils.ts         ← cn() helper
├── routes/
│   ├── __root.tsx       ← LanguageProvider + 404
│   ├── index.tsx        ← Page principale (14 sections)
│   ├── merci.tsx        ← Page post-formulaire
│   ├── admin.tsx        ← Layout admin
│   ├── admin.login.tsx  ← Login admin
│   └── admin.leads.tsx  ← Panel leads
├── test/            ← Vitest (calculatrice + traductions)
├── worker.ts        ← API Cloudflare Workers + D1
├── main.tsx         ← Point d'entrée React
└── styles.css       ← Design system Noir/Or (oklch)
```

---

## Personnalisation client (SWAP)

**Fichier principal** : `src/lib/config.ts`

Voir `CLIENT_SWAP.md` pour le guide complet.

---

## Design System

Palette par défaut : **Noir/Or** (oklch)

| Variable | Couleur | Usage |
|---|---|---|
| `--gold` | oklch(0.76 0.12 85) | Accent principal |
| `--gold-glow` | oklch(0.82 0.14 85) | Hover/glow |
| `--black-deep` | oklch(0.08 0.005 260) | Fond principal |
| `--black-surface` | oklch(0.12 0.008 260) | Fond cartes |

Polices : **Montserrat** (titres) + **Inter** (corps)

---

## Différences vs template résidentiel

| Aspect | Résidentiel | Commercial |
|---|---|---|
| Lead flow | Onglets Achat/Vente | Formulaire unique (type projet + montant) |
| Simulateur | 250K$-1M$ | 500K$-50M$ + donut chart |
| Sections | 32 composants | 20 composants |
| Services | 3 piliers fixes | 4 services paramétrables |
| Sections uniques | LeadMagnet, WhatsApp, Properties | ValueCards, Elev8Event, Podcast, Academy |
| Thème | Navy/Crimson | Noir/Or |

---

## Déploiement

```bash
bun run build
npx wrangler deploy
node post-deploy.cjs   # Configurer secrets
```
