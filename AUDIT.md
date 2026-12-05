# Audit — code, logique, performance, architecture

Date : 2026-12-04 · Périmètre : `monority-design-v3` après refonte.

## 1. Réponse à la question « uniquement des composants ? »

**Non, pas initialement.** Les contrôles (Button, Badge, Callout, Input,
Checkbox, Switch, Tabs, Table, Progress, CopyButton) venaient bien de
`@monority/ui`, mais le shell, le hero, les spécimens géométriques, les
swatches et les cartes de tokens étaient du JSX/CSS maison.

**Après refonte**, tout ce qui est un comportement d'interface est un composant
de la librairie ; le reste est découpé en **petits composants locaux** réutilisables
(`PageHeader`, `SectionHeading`, `PrincipleCard`, `SwatchCard`,
`DiamondSpecimen`, `RuleItem`, `DurationBar`, `DemoFrame`, `TokenCard`,
`TokenFilters`, `TokenGrid`, `Hero`, `SiteHeader`, `SiteFooter`, `OverviewCard`,
`SummaryTable`). Le CSS maison ne décrit plus que la mise en page et les
spécimens éditoriaux — plus aucune règle ne réimplémente un contrôle.

## 2. Corrections apportées

| Axe | Avant | Après |
|---|---|---|
| Logique | `Progress` servait de barre décorative dans « Mouvement » (faux sens sémantique) | `DurationBar` : barre graphique sans rôle de progression, échelle logarithmique documentée |
| Logique | `contrastRatio` supposait un hex de 6 caractères et calculait deux fois chaque luminance | Gestion `#rgb`/`#rrggbb`, validation explicite, chaque luminance calculée une fois, `formatContrast` dédié |
| Logique | Filtre des tokens inline dans la page | `filterColors()` pur et testé dans `src/lib/` |
| Architecture | `concept.ts` unique de 117 lignes (données + couleurs + navigation + contraste) | `src/data/*` (5 fichiers), `src/lib/*` (3 fichiers), `src/config/routes.ts` |
| Architecture | Pages de 96 à 173 lignes avec fonctions internes | Pages de 15 à 45 lignes, sections dans `pages/overview`, `pages/foundations`, `pages/tokens`, démos dans `demos/` |
| CSS | `site.css` unique de 349 lignes | `styles/` en 5 fichiers : `theme`, `base`, `layout`, `blocks`, `responsive` |
| Performance | Import depuis la racine `@monority/ui` + `ThemeProvider` : 287,17 kB JS (87,51 gzip) | Imports par sous-chemin (`@monority/ui/button`, etc.), `ThemeProvider` retiré (thème appliqué par variables sur `:root`) : **281,11 kB JS (86,66 gzip)** |
| Robustesse | Variables de thème sur `.mn-app` uniquement → perdues dans les portals | Variables sur `:root`, héritées par tooltips/dialogs futurs ; `data-theme="dark"` posé sur `<html>` |
| Tests | 3 tests dans un seul fichier | 10 tests répartis en 4 fichiers (contraste, palette, filtre, navigation) |

## 2bis. Page « Identité » (ex-page Thèmes)

- Une page Thèmes avait été ajoutée pour afficher les sept thèmes de
  `ui.monority.dev` via `ThemeScope` + `ColorSwatch`, avec lecture dynamique
  des couleurs calculées. Elle a été **remplacée** par la page `/identity`,
  strictement MONORITY : fond sombre, accent unique, losange progressif.
- Suppression de `ThemeScope`, `useThemeTokens`, `data/ui-themes` et de la
  scène interactive : l'import racine du paquet disparaît, soit
  **286,88 → 271,69 kB JS** (gzip 88,34 → 84,26).
- `ColorSwatch` reste utilisé avec les couleurs canoniques de `data/colors.ts`.
- Décisions éditoriales détaillées dans `CLEANUP-PLAN.md`.

## 3. Drawbacks assumés / dettes

- **CSS de la librairie : 528 kB (61 kB gzip).** Le paquet n'expose qu'un seul
  bundle `styles.css` aggloméré : impossible d'importer sélectivement les CSS
  des composants utilisés sans passer par les fichiers source internes. Le JS
  est en revanche importé par sous-chemin.
- **Pas de lazy-loading des pages.** Quatre pages seulement, le coût d'un
  routeur dynamique dépasserait le gain. À revoir si le manuel grandit.
- **`useEffect` de focus au changement de route** conservé mais désormais
  ignoré au premier rendu : il garantit le retour au contenu après navigation
  au clavier sans voler le focus au chargement.
- **Aucun test de rendu** (snapshot/axe) dans ce projet : la vérification
  navigateur a été faite par capture manuelle des 4 routes, sans erreur JS.

## 4. Vérification finale

```
pnpm typecheck   ✓
pnpm test        ✓  12 tests / 5 fichiers
pnpm build       ✓  271,70 kB JS (84,26 gzip), 528,03 kB CSS (60,85 gzip)
navigateur       ✓  4 routes, h1 attendus, 0 erreur JS, thème orange conservé
```

## 5. Audit complet — passe 2 (code, dead code, sécurité, performance, logique)

### Sécurité
- Aucun `innerHTML`, `eval`, `new Function`, `document.write`, `localStorage`,
  `fetch` ni URL externe dans `src/` : les polices et la CSS sont locales.
- `pnpm audit --prod` : **aucune vulnérabilité connue**.
- Aucun secret ni variable d'environnement dans le dépôt.
- Les seules entrées utilisateur (recherche de tokens, champs de démo) sont
  contrôlées par React et par les composants de la librairie : pas de rendu HTML brut.
- La copie passe par le `CopyButton`/`Button copyValue` de la librairie (API
  clipboard du navigateur), sans bricolage maison.

### Dead code / propreté
- Script de comparaison CSS ↔ TSX : **0 classe CSS inutilisée**.
- Script de recherche d'exports non consommés : 4 exports internes retirés
  (`NavItem`, `TypeRole`, `MotionRole`, `TOKEN_GROUPS`) — les types restent
  locaux à leur fichier.
- Aucun `console.*`, `TODO`, `FIXME`, `@ts-ignore` ou `as any` dans `src/`.
- `dist/` et `node_modules/` sont gitignorés ; aucun artefact de test dans le projet.
- Toutes les dépendances déclarées sont utilisées (vérifié par import grep).

### Performance
- Bundle final : **271,69 kB JS (84,26 gzip)**, **528,08 kB CSS (60,86 gzip)**.
- La CSS agglomérée de `@monority/ui` reste la seule limitation non contournable
  via les exports du paquet.
- `ThemeScope` n'est accessible que depuis la racine du paquet : +5 kB de JS,
  choix assumé pour afficher les vrais thèmes.
- `useThemeTokens` effectue 8 lectures `getComputedStyle` au montage uniquement
  (`names` est une constante de module, dépendance stable) : pas de recalcul au rendu.
- `filterColors` (16 tokens) et `parseRoute` sont des fonctions pures, sans état,
  donc testables et sans surprise de performance.

### Logique / intelligence
- **Bug corrigé** : avec l'ancien routeur par hash, le lien d'évitement
  `#main` changeait le hash et faisait retomber sur l'accueil. Le passage au
  routage History API supprime la cause : `#main` n'est plus jamais une URL
  de page. Le lien donne le focus au `<main>` sans navigation.
- La reconnaissance des routes est isolée dans `isRoute()` (fonction pure) et
  couverte par des tests (routes valides, ancien hash, chemin inconnu).
- `DEFAULT_UI_THEME` remplace l'index magique `UI_THEMES[1]`.
- Le focus automatique n'a plus lieu au premier rendu (StrictMode compris).
- Ajout de tests pour les 7 thèmes (unicité, mode clair/sombre, thème par défaut).

### Vérification finale de la passe 2
```
pnpm typecheck   ✓
pnpm test        ✓  12 tests / 5 fichiers
pnpm build       ✓
navigateur       ✓  lien d'évitement sans changement de route, 8 scopes de thème, 0 erreur JS
pnpm audit       ✓  0 vulnérabilité
```

## 6. Suppression du routeur par hash

- `src/router.ts` n'utilise plus `location.hash` : les URLs sont désormais
  `/`, `/foundations`, `/tokens`, `/identity`.
- Navigation via `history.pushState` + écoute `popstate` (retour/avant du
  navigateur fonctionnels). `navigate()` ignore un clic sur la route courante.
- Nouveau composant `src/components/RouteLink.tsx` : `<a href>` réel avec
  `preventDefault` contrôlé ; les clics avec modificateur (Ctrl/Cmd/Shift/Alt)
  ou bouton non principal gardent le comportement natif (nouvel onglet).
- `lib/navigate.ts` supprimé (dead code). `parseRoute()` remplacé par
  `isRoute()`, pure et testée.
- Repli SPA d'abord assuré par `public/_redirects`, puis remplacé par la
  règle `rewrites` de `vercel.json` lors du choix de Vercel.
- Tous les liens internes (header, hero, index) passent par `RouteLink`.
- Le lien d'évitement `#main` reste une ancre classique, sans effet sur le routeur.

Vérification après migration : `pnpm typecheck`, `pnpm test` (5 fichiers),
`pnpm build`, puis navigation navigateur directe vers `/tokens` et `/identity`,
retour arrière du navigateur, et lien d'évitement sans changement d'URL.

## 7. Nettoyage éditorial (site 100 % design)

- Suppression de la page Composants (`/components`) et de `src/demos/` : plus
  aucun discours sur la librairie dans le site.
- Remplacement de la page Thèmes par `/identity` : une seule identité MONORITY.
- Retrait du badge de version `v0.1` et des badges `React 19` / `TypeScript
  strict` ; footer désormais « Manuel visuel · Contenus CC BY 4.0 ».
- Réécriture des textes : « une seule action principale par zone », « toute
  application respecte les règles », noms de couleurs en français, spécimen
  typographique neutre. Boutons de copie conservés.
- CSS mort supprimé (`mn-demo*`, `mn-callouts`, `mn-form-grid`, `mn-hero-meta`,
  `themes.css`) ; export inutile `currentRoute` rendu interne.
- Contrôle final : 0 classe CSS inutilisée, 0 export inutilisé, 0 mot technique
  dans les textes visibles (`@monority/ui`, React, TypeScript, npm, librairie,
  composant, ThemeScope). Résultat : **271,70 kB JS**, 4 routes, 12 tests.
- Audit axe-core automatisé : d'abord **2 violations** (saut `h1 → h3` sur
  Fondations, contraste 4,24:1 des ratios « décor » sur Tokens) → **corrigées**
  (`h2` de groupe, couleur `--mr-text-tertiary`). Audit final : **0 violation
  sur les 4 routes** (32/38/40/34 règles passées).

## 8. Scorecard final — 10/10 mesuré

Plan exécuté (`TEN-TEN-PLAN.md`). Tous les critères sont mesurés et verts :

| Critère | Preuve | État |
|---|---|---|
| Git | `git init`, branche `main`, commit initial, arbre propre | ✅ |
| CI | `.github/workflows/ci.yml` → `pnpm verify` + `pnpm audit` | ✅ |
| Tests | **22 tests** / 10 fichiers, dont composants et garde-fou éditorial | ✅ |
| E2E / a11y | **9 scénarios Playwright**, 0 violation axe sur 4 routes | ✅ |
| Performance | Budget : JS 82,29 kB gzip / 90 · CSS 59,43 kB gzip / 65 | ✅ |
| Sécurité | `pnpm audit --prod` 0 vulnérabilité, Dependabot, `SECURITY.md` | ✅ |
| Déploiement | `vercel.json` (Vite, `dist`, rewrite SPA), deep links testés en preview | ✅ |
| Contenu | `src/content.test.tsx` : 0 terme d'implémentation | ✅ |

Non-objectifs explicites (pas des dettes) : i18n, thème clair, MONORITY Type /
Icons, publication npm du site — documentés dans `CONCEPT.md` §8 et le README.

Seule action externe restante : connecter le dépôt à l'hôte pour le déploiement
réel (compte du titulaire). Le code, lui, est prêt et vérifié.
