# Escale AI

Site vitrine statique d’**Escale AI**, une offre d’agents IA pour l’acquisition adressée aux **agences** et aux **annonceurs**, avec une offre d’infrastructure **Package Hermes**.

## Architecture

- `/` — hub bi-audience : écran d’entrée « agence ou annonceur » (redirection vers le bon parcours, choix mémorisé, échappatoire « explorer »), trois parcours, les agents, le modèle de validation, les offres ;
- `/agences/` — landing agence : capacité de production, multi-comptes, validation par les consultants, calculateur d’économies (temps libéré, ETP, net après abonnement) ;
- `/annonceurs/` — landing annonceur : internaliser Google Ads et Social Ads sans dépendre d’une agence, calculateur d’économies (honoraires repris + temps interne, hors gain de performance) ;
- `/hermes/` — offre premium Package Hermes : Hermes Agent installé sur votre infrastructure avec tous les MCP configurés (Google Ads, Meta Ads, GTM, GA4, GSC, Google Workspace, CRM, navigateur), livré en 5 jours ouvrés.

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
- `calculator.js` — fonctions pures `agencySavings` / `advertiserSavings` (testables sous Node) et rendu DOM des deux calculateurs ;
- `script.js` — navigation mobile, smooth scroll, année et écran d’entrée agence / annonceur ;
- `favicon.svg` — identité Escale AI ;
- `og-image.svg` / `og-image.png` — image sociale du hub (1200 × 630) ;
- `agences/og-image.png`, `annonceurs/og-image.png`, `hermes/og-image.png` — images sociales par parcours ;
- `sitemap.xml`, `robots.txt` — indexation.

## Publication

Le dépôt est la source du site déployé sur Netlify (`https://escaleai.netlify.app/`). Aucun formulaire ni tracking n’est branché : le CTA utilise le Calendly validé `https://calendly.com/escaleads/30min`. Les tarifs affichés sont des cadres indicatifs à valider avant publication.

## Journal

- v6 (2026-12-29) : hub bi-audience, pages `/agences/` et `/hermes/`, Package Hermes avec MCP, images OG, sitemap et robots.
- v7 (2026-12-29) : écran d’entrée animé agence / annonceur sur la page d’accueil (`localStorage` + `sessionStorage`, `Échap`, ancre directe ignorée, `prefers-reduced-motion`).
- v8 (2026-12-29) : calculateurs d’économies agences et annonceurs (section 06 / 07, calcul local, hypothèses affichées, `calculator.js`).
