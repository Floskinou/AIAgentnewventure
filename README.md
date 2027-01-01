# AutopilAds

Site vitrine statique d’**AutopilAds**, une offre d’agents IA pour l’acquisition adressée aux **agences** et aux **annonceurs**, avec une offre d’infrastructure **Package Hermes**. Design v12 (inspiré d’Adchestra) : fond blanc, accent bleu #2563EB, typographie Geist / Geist Mono, cartes arrondies, bande CTA sombre et animations (démo de conversation animée, étapes interactives, révélations au scroll).

## Architecture

- `/` — hub bi-audience : écran d’entrée « agence ou annonceur » (redirection vers le bon parcours, choix mémorisé, échappatoire « explorer »), trois parcours, les agents, le modèle de validation, les offres ;
- `/agences/` — landing agence : capacité de production, multi-comptes, validation par les consultants, calculateur d’économies (temps libéré, ETP, net après abonnement) ;
- `/annonceurs/` — landing annonceur : internaliser Google Ads et Social Ads sans dépendre d’une agence, calculateur d’économies (honoraires repris + temps interne, hors gain de performance) ;
- `/hermes/` — Package Hermes : Hermes Agent installé sur votre infrastructure avec tous les MCP configurés (Google Ads, Meta Ads, GTM, GA4, GSC, Google Workspace, CRM, navigateur), inclus dans le déploiement.

## Offre fusionnée (v9)

Une seule grille pour les agences, les annonceurs et Hermes : 01 Cadrage 30 min (gratuit) → 02 Audit & cadrage (à partir de 990 € HT, déduit du déploiement si on travaille ensemble ensuite) → 03 Déploiement Agents + Hermes (sur devis) → 04 Exploitation mensuelle (sur devis). Le package Hermes et les MCP ne sont plus facturés séparément. Prix d’appel AutopilAds : audit à 990 € HT (l’audit public Kirako reste à partir de 3 000 € HT ; 4 000 € HT à compter du 1er janvier 2027).

Les agents couvrent Google Ads, Meta Ads, Google Tag Manager, Google Analytics 4, Google Search Console et le reporting multi-comptes. Les publications, modifications de budget et envois client restent soumis aux permissions et validations définies avec le client.

## Prévisualisation locale

```bash
python3 -m http.server 4173
```

Puis ouvrir `http://127.0.0.1:4173/`.

## Fichiers

- `index.html` — hub bi-audience ;
- `agences/index.html` — parcours agence ;
- `annonceurs/index.html` — parcours annonceur ;
- `hermes/index.html` — package Hermes (infrastructure + MCP) ;
- `styles.css` — design responsive partagé (thème noir/lime, composants v6) ;
- `assets/logos/` — logos Claude (Anthropic), ChatGPT (OpenAI), Mistral AI, OpenRouter, NVIDIA NIM, Google Ads, Meta Ads, Google Tag Manager, Google Analytics 4, Search Console, et `hermes.png` (logo Hermes Agent) ;
- `calculator.js` — fonctions pures `agencySavings` / `advertiserSavings` (testables sous Node) et rendu DOM des deux calculateurs ;
- `script.js` — navigation mobile, smooth scroll, année et écran d’entrée agence / annonceur ;
- `favicon.svg` — identité AutopilAds ;
- `og-image.svg` / `og-image.png` — image sociale du hub (1200 × 630) ;
- `agences/og-image.png`, `annonceurs/og-image.png`, `hermes/og-image.png` — images sociales par parcours ;
- `sitemap.xml`, `robots.txt` — indexation.

## Publication

Le dépôt est la source du site déployé sur Netlify (`https://escaleai.netlify.app/`). Aucun formulaire ni tracking n’est branché : le CTA utilise le Calendly validé `https://calendly.com/escaleads/30min`. Les tarifs affichés sont des cadres indicatifs à valider avant publication.

## Journal

- v6 (2026-12-29) : hub bi-audience, pages `/agences/` et `/hermes/`, Package Hermes avec MCP, images OG, sitemap et robots.
- v7 (2026-12-29) : écran d’entrée animé agence / annonceur sur la page d’accueil (`localStorage` + `sessionStorage`, `Échap`, ancre directe ignorée, `prefers-reduced-motion`).
- v8 (2026-12-29) : calculateurs d’économies agences et annonceurs (section 06 / 07, calcul local, hypothèses affichées, `calculator.js`).
- v9 (2026-12-29) : offre fusionnée avec le package Hermes (cadrage gratuit → audit 990 € HT → déploiement et exploitation sur devis), calculateurs recalculés sur l'audit (gain net 1re année, délai de récupération).
- v10 (2026-12-29) : section « Fonctionne avec vos abonnements » sous le hero (accueil + Hermes) avec logos Claude, ChatGPT, Mistral ; compatibilité vérifiée dans Hermes Agent (ChatGPT/Codex OAuth ; Claude Max + crédits d’usage via OAuth/Claude Code ; Mistral par clé API, pas d’OAuth natif).
- v11 (2026-12-29) : logos des cinq expertises (Google Ads, Meta Ads, GTM, GA4, Search Console) dans le bandeau stack des 4 pages.
- v12 (2026-12-29) : refonte visuelle type Adchestra (blanc/bleu/Geist, cartes douces) sur les 4 pages ; accueil réécrit (hero centré avec logos inline, démo de chat animée « Hermes · revue acquisition », cartes Analyser/Planifier/Automatiser, étapes de déploiement interactives, bandeau CTA sombre) ; animations reveal au scroll, header au scroll, FAQ animée ; images OG régénérées en thème clair ; écran d’entrée et calculateurs restylés en clair.
- v12.1 (2026-12-29) : calculateurs — les montants d’économie s’affichent avec un signe moins typographique (−) au lieu du « + » (économie annuelle, gain mensuel, honoraires repris, temps libéré, gain net 1re année) ; `calculator.js?v=4`.
- v13 (2026-12-29) : accroche hero « Pilotez Google Ads et Meta Ads avec Hermes Agent — en utilisant vos abonnements Claude, ChatGPT ou Mistral » (logos inline conservés), title/description/OG alignés, styles.css?v=13.
- v14 (2026-12-29) : logo Hermes Agent (`assets/logos/hermes.png`) dans l’en-tête de la fenêtre de chat animée à la place du logo Claude ; `styles.css?v=14`.
- v15 (2026-12-29) : prix de l’audit & cadrage passé de 3 000 € HT à 990 € HT (pages, offre, FAQ, JSON-LD hermes price 990, calculateurs AUDIT_FROM=990 et libellés, OG agences, `calculator.js?v=5`).
- v16 (2026-12-29) : section « parcours » retravaillée autour de l’offre Hermes — auto-hébergé sur le VPS de l’agence ou de l’annonceur, ou géré par AutopilAds sur son VPS propre ; textes Hermes/infrastructure harmonisés sur les 4 pages.
- v17 (2026-12-29) : section parcours — agence et annonceur regroupés dans une seule carte « Hermes auto-hébergé sur le VPS de l’agence ou de l’annonceur » (liens vers les deux parcours), en face de la carte « Hermes géré par AutopilAds sur son VPS propre » ; grille 2 colonnes `.path-grid-2`, `styles.css?v=15`.
- v18 (2026-12-29) : section Abonnements — ajout du groupe « Ou avec vos clés API » avec OpenRouter (OPENROUTER_API_KEY) et NVIDIA NIM (NVIDIA_API_KEY, build.nvidia.com) et leurs logos (accueil + page Hermes) ; `styles.css?v=16`.
- v19 (2026-12-29) : changement de nom de marque — « Escale AI » devient « AutopilAds » sur les 4 pages, les métadonnées/JSON-LD, les images OG, le wordmark (Autopil/Ads), le favicon (bleu #2563EB) et la documentation ; URLs et « Escale Ads » inchangés.
- v20 (2026-12-29) : le cadrage gratuit passe de 20 à 30 minutes (accueil, agences, annonceurs, hermes — textes, FAQ, JSON-LD, étapes, CTA) ; le lien Calendly `calendly.com/escaleads/30min` était déjà à 30 min.
- v21 (2026-12-29) : baseline sous le logo (header, écran d’entrée, footer des 4 pages) — « AI Agents for Digital Marketing. » (Geist Mono) + « Automatisez vos opérations. Gardez le contrôle. » (Geist) ; `.brand-lockup`/`.brand-name`/`.brand-tag`, `styles.css?v=17`.
- v22 (2026-12-29) : ajout du tag Google Analytics 4 `G-4SFKBZC02Z` (gtag.js, juste avant `</head>`) sur les 4 pages ; aucun bandeau de consentement aux cookies sur le site à ce stade.
- v23 (2026-12-29) : consentement cookies façon Tarte au citron, natif (`consent.js?v=1`) — bandeau (« Tout accepter » / « Continuer sans accepter » / « Personnaliser »), panneau de préférences (Nécessaires + Mesure d’audience GA4), choix en localStorage `autopilads-consent`, bouton « Gérer les cookies » dans le footer des 4 pages, GA4 chargé uniquement après acceptation (plus de snippet gtag inline dans le head), retrait = drapeau `ga-disable-` + suppression des cookies `_ga*` ; `styles.css?v=18`.
- v24 (2026-12-29) : la fenêtre de consentement cookies devient une modale centrée (`.consent-card`, `role="dialog" aria-modal="true"`) avec voile flou `.consent-overlay` (blur 7px) et scroll verrouillé (`body.consent-lock`) ; impossible de continuer sans choisir (Échap inactif, Tab piégé dans la fenêtre) ; « Personnaliser » ouvre le panneau de préférences, lui aussi centré sur voile flou ; `styles.css?v=19`.
- v25 (2026-12-29) : logo et baseline agrandis — marque 22 px, `.brand-mark` 30 px (38 px dans l’écran d’entrée), baseline 11,5 px / 10,8 px (mono) ; header porté à 76 px (body padding-top + menu mobile + scroll-padding-top 96px), tailles réduites en mobile ≤620 px ; `styles.css?v=20`.
- v26 (2026-12-29) : le triangle est passé sous le mot-symbole, dans la rangée de baseline (`.brand-baseline` flex : triangle + `.brand-tag`) avec viewBox recadré `4 5 28 26` pour que la pointe touche le haut de la 1re ligne du slogan et la base le bas de la 2e ligne ; hauteur du mark calée sur celle du bloc baseline (31,4 px desktop, 27,6 px mobile) ; `styles.css?v=21`.
- v27 (2026-12-29) : nom « AutopilAds » replacé à droite du triangle, au-dessus de la baseline (grille `.brand-lockup` : colonne 1 = triangle sur la rangée 2, colonne 2 = nom rangée 1 + baseline rangée 2 ; `.brand-baseline{display:contents}`) ; nom adapté en taille (24 px dans le header, 22 px footer, 26 px écran d’entrée, 20 px mobile) ; `styles.css?v=22`.
- v28 (2026-12-30) : quick wins audit — og:image annonceurs réparé + og:image:alt/twitter:image ; apple-touch-icon 180px ; titre /hermes/ raccourci (53 car.) ; `--muted-2` #7C8798 → #5F6B7C (contraste AA 5,4:1) ; `consent.js?v=2` (choix expiré après 183 jours) ; `_headers` Netlify (CSP, nosniff, Referrer-Policy, Permissions-Policy, HSTS déjà fourni, cache immutable /assets/* et og) ; `404.html` brandée ; pages `/mentions-legales/` et `/politique-de-confidentialite/` (Escale Ads SAS, SIREN 831868765, Netlify) + liens footer ; `sitemap.xml` lastmod 2026-12-30 + pages légales ; `styles.css?v=23`.
- v29 (2026-12-30) : page `/contact/` (formulaire Netlify Forms `contact`, champs nom/entreprise/email/téléphone/site/besoin/message/consentement, honeypot, redirection `/contact/merci/`), coordonnées (06 50 21 67 29, contact@escale-ads.com, ESCALE ADS 272 av. Frédéric Sabatier d’Espeyran 34090 Montpellier, lun–ven 9h–18h), JSON-LD ContactPage/Organization ; footer « Nous contacter » → `/contact/` sur toutes les pages ; page merci `noindex` ; téléphone ajouté aux pages légales ; `styles.css?v=24`.
- v30 (2026-12-30) : `netlify.toml` (`publish = "."`, `[build.processing] ignore_html_forms = false`) pour activer la détection/collecte des formulaires Netlify sans réglage dashboard — nécessaire pour que le formulaire `contact` fonctionne.
- v31 (2026-12-30) : Mistral requalifié fournisseur « clé API » (aucun OAuth abonnement sous Hermes) — déplacé dans le groupe « Ou avec vos clés API » (Mistral, OpenRouter, NVIDIA NIM = 3 cartes .subs-logos) ; abonnements OAuth = Claude Code + ChatGPT (2 cartes .subs-logos-2) ; h1/meta/og/twitter/note mis à jour (index + /hermes/) ; couleurs #7C8798 codées en dur remplacées par var(--muted-2) ; `styles.css?v=25`.
- v32 (2026-12-30) : suppression de l’écran d’entrée agence/annonceur (markup `.audience-gate` retiré d’index.html, bloc JS gate retiré de script.js, règles CSS gate/audience retirées, `escale-audience` retiré de la politique de confidentialité) ; `script.js?v=7`, `styles.css?v=26`.
- v33 (2026-12-30) : logo/lockup — baseline simplifiée sur une ligne « Automatisez votre marketing digital. Gardez le contrôle » (ligne mono « AI Agents for Digital Marketing. » supprimée) ; triangle `.brand-mark` 38 px aligné sur les 2 lignes (grid-row 1 / span 2, align-self center), 31 px mobile ; `.brand-tag` monolithique + `text-wrap:balance` (2 lignes équilibrées à 390 px) ; `styles.css?v=27` sur les 9 pages.
- v34 (2026-12-30) : nouvelle section « 02 Pourquoi Hermes » sur `/hermes/` (comparatif `.why-table` : chat grand public / automatisation no-code / scripts maison / Hermes Agent sur 7 critères, responsive cartes à ≤860 px avec `data-label`) + 3 cartes « Vous restez propriétaire / Vos accès restent côté serveur / Un harnais, tous vos modèles » + note honnête « Et quand un chat suffit ? » ; sections renumérotées 01→09 ; `styles.css?v=28`.
- v35 (2026-12-30) : suppression des dernières mentions de l’ancienne marque sur le site — libellé carte parcours accueil (« 02 / AutopilAds »), titres de consoles de démonstration (`AutopilAds / démonstration`, `AutopilAds / annonceur`, `AutopilAds / hermes`) et label comparatif annonceurs (« MODÈLE AutopilAds »). « Escale Ads » (entité légale) et `escaleai.netlify.app` inchangés.
- v36 (2027-01-01) : vidéo YouTube `W9EEpLBMmiw` intégrée sur `/agences/` dans un bandeau `.video-band` inséré entre le bandeau stack et « 01 Le problème agence » : carte `.agent-console.video-card` (topbar « AutopilAds / vidéo · 1:20 ») + façade cliquable `.video-facade` (poster local `assets/video/agence-agents-ia.jpg` 1280×720, bouton play, aucun script YouTube avant clic ; sans JS le lien ouvre YouTube). `script.js` v8 crée l’iframe `youtube-nocookie.com/embed/<id>?autoplay=1&rel=0&modestbranding=1&playsinline=1` au clic ; `_headers` CSP ajoute `frame-src https://www.youtube-nocookie.com` ; politique de confidentialité complétée (vidéo, cookies YouTube après clic, date 1er janvier 2027) ; `styles.css?v=29`.
- v37 (2027-01-01) : lancement des optimisations d’audit — (1) SEO : canonical/og:url/og:image/twitter:image/JSON-LD/sitemap/robots basculés de `escaleai.netlify.app` vers `https://autopilads.com`, sitemap réduit aux 5 URL indexables avec `lastmod 2027-01-01`, `noindex,follow` sur mentions légales + politique de confidentialité, `_redirects` (301 `/index.html`→`/`, pages `index.html`, et règle domaine `escaleai.netlify.app/*` → autopilads.com) ; (2) JSON-LD : ProfessionalService enrichi (legalName, founder Florent Meyer, logo, image, email, téléphone, adresse Montpellier, sameAs YouTube, @id `https://autopilads.com/#organization`), FAQPage ajouté sur /agences/ (8 Q dont « n8n/Zapier » et « Combien coûte un déploiement ? ») et /annonceurs/ (6 Q), BreadcrumbList + fil d’Ariane visible `.crumbs` sur 6 sous-pages, Service hermes rattaché à l’@id d’organisation ; (3) perf/RGPD : polices Geist auto-hébergées (`assets/fonts/geist-latin.woff2` 28 Ko, `geist-mono-latin.woff2` 22 Ko, @font-face variable 100-900) — plus de requête fonts.googleapis/gstatic, CSP resserrée (`style-src 'self'; font-src 'self'`) ; lazy-load des logos accueil ; contrastes (`.chat-input`, `.calc-breakdown small`) et cibles tactiles nav/footer ≥ 40 px ; (4) CRO : UTM sur les 25 liens Calendly (`utm_source=autopilads&utm_medium=site&utm_campaign=cadrage-30-min&utm_content=<page>-<emplacement>`), événements GA4 `click_calendly`, `click_phone`, `calculator_use`, `generate_lead` (page merci) envoyés uniquement après consentement (script.js), « réponse sous 24 h ouvrées » sur /contact/, bandeau vidéo repris sur l’accueil ; `styles.css?v=30`, `script.js?v=9`.
