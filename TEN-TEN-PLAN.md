# Plan « 10/10 » — de 8/10 à un projet vérifiable

**Statut : EXÉCUTÉ.** Git initialisé, CI en place, 22 tests, 9 scénarios E2E
(0 violation axe), budget respecté, Dependabot/SECURITY, Vercel configuré.
Scorecard final dans `AUDIT.md` §8. Ultime action externe : brancher le dépôt
sur l'hôte de déploiement.

## Définition du 10/10

Un projet est 10/10 quand **tout ce qui est promis est mesuré et vert**, et
quand ce qui n'est pas fait est **un non-objectif explicite**, pas un oubli.

Non-objectifs assumés (documentés dans `CONCEPT.md` §8, donc **pas** des dettes) :
i18n, thème clair, MONORITY Type, MONORITY Icons, publication npm du site.

Objectifs mesurables retenus : Git, CI, tests, accessibilité, budget de
performance, sécurité, déploiement statique, garde-fou éditorial.

---

## État actuel (base 8/10)

| Critère | Aujourd'hui | Cible |
|---|---|---|
| Git | aucun dépôt | commit initial, arbre propre |
| CI | aucune | workflow vert sur push/PR |
| Tests | 12 tests purs | ≥ 20 tests dont composants + garde-fou contenu |
| E2E / a11y | audit axe manuel hors projet | Playwright + axe intégrés, 0 violation |
| Performance | 271,70 kB JS / 528 kB CSS | budget scripté : JS gzip ≤ 90 kB, CSS gzip ≤ 65 kB |
| Sécurité | audit ponctuel | `pnpm audit` en CI + Dependabot |
| Déploiement | `_redirects` seul (Netlify) | `vercel.json` + deep links vérifiés |
| Contenu | contrôle grep ponctuel | test automatique « zéro mot technique » |

---

## Phase 0 — Socle Git (≈ 10 min)

- `git init` dans `~/projects/monority-design-v3`, branche `main`.
- Vérifier `.gitignore` (`node_modules/`, `dist/`), ajouter `playwright-report/`,
  `test-results/`.
- Commit initial : tout le projet, aucun secret, aucun artefact de build.
- **Acceptation** : `git status --short` vide, `git log --oneline` contient le commit.

## Phase 1 — CI (≈ 30 min)

- `.github/workflows/ci.yml` :
  - `pnpm/action-setup@v4` (version du `packageManager`), `actions/setup-node@v4` (Node 22), cache pnpm ;
  - `pnpm install --frozen-lockfile` ;
  - `pnpm verify` (défini dans `package.json`) ;
  - `pnpm audit --prod --audit-level=high`.
- Script `verify` = `typecheck && test && build && test:e2e && check:budget`.
- **Acceptation** : le workflow passe sur un push de test ; badges ou lien de run documenté dans le README.

## Phase 2 — Tests (≈ 1 h)

### 2.1 Tests de composants (Vitest + Testing Library)
- Ajouter en devDependencies : `@testing-library/react`, `@testing-library/jest-dom`,
  `@testing-library/user-event`, `jsdom`.
- `vitest.config.ts` avec `environment: 'jsdom'` et `setupFiles: ['./src/test/setup.ts']`.
- Tests :
  - `RouteLink` : clic simple → `pushState`, clic Ctrl → pas de navigation ;
  - `TokenFilters` : saisie + filtre → nombre de cartes cohérent ;
  - `App` : navigation entre les 4 routes, focus du lien d'évitement ;
  - `Identity` : les couleurs de marque sont affichées.
- **Acceptation** : ≥ 20 tests au total, `pnpm test` vert.

### 2.2 Garde-fou éditorial (le plus important)
- `src/content.test.tsx` : rend chaque page, récupère `document.body.innerText`,
  affirme l'absence de `@monority/ui|React|TypeScript|npm|ThemeScope|librairie|bibliothèque|composant|implémenté|bundle`.
- **Acceptation** : le test échoue si une phrase technique réapparaît dans le site.

### 2.3 E2E + accessibilité
- Ajouter `@playwright/test` et `@axe-core/playwright` (versions alignées sur le
  Chromium déjà en cache local).
- `playwright.config.ts` : `webServer` → `pnpm preview --port 5175`, baseURL locale.
- `e2e/site.spec.ts` :
  - 4 routes en HTTP 200 + h1 attendu ;
  - `AxeBuilder` → **0 violation** sur chaque route ;
  - bouton retour navigateur, lien d'évitement, absence de liens morts.
- Scripts : `test:e2e`, `test:a11y`.
- **Acceptation** : `pnpm test:e2e` vert, 0 violation axe, rapport archivé en CI.

## Phase 3 — Budget de performance (≈ 20 min)

- `scripts/check-budget.mjs` : lit `dist/assets/index-*.js/css`, calcule les tailles
  gzip, échoue si JS > 90 kB ou CSS > 65 kB ; affiche un tableau lisible.
- Intégrer à `verify` et à la CI.
- Documenter dans `AUDIT.md` : la CSS de 61 kB gzip est une contrainte amont
  (`@monority/ui` n'expose qu'un bundle aggloméré) ; le budget la rend
  **surveillée**, pas ignorée.
- Optionnel (hors périmètre 10/10, à proposer en amont) : PR sur
  `lib-monority-react` pour exposer des CSS par composant, puis importer
  uniquement les styles utilisés → objectif CSS < 25 kB gzip.
- **Acceptation** : `pnpm check:budget` vert et chiffres dans le README.

## Phase 4 — Déploiement (≈ 30 min + compte hôte)

- `vercel.json` : framework `vite`, `installCommand` pnpm gelé, `buildCommand`
  `pnpm build`, `outputDirectory: dist`, rewrite SPA `/(.*)` → `/index.html`.
- Retrait des restes Netlify (`netlify.toml`, `public/_redirects`).
- E2E : deep links `/tokens` et `/identity` servis en `pnpm preview` (déjà prévu).
- README : section « Déployer sur Vercel ».
- **Acceptation** : build de production servi en preview, deep links 200 ;
  le déploiement réel reste une action du titulaire du compte (documentée).

## Phase 5 — Sécurité & clôture (≈ 20 min)

- `.github/dependabot.yml` : ecosystem `npm` (hebdo) + `github-actions` (hebdo).
- `pnpm audit --prod` dans `verify` (donc en CI).
- `SECURITY.md` court : signalement des vulnérabilités, périmètre, licence.
- Mettre à jour `README.md`, `AUDIT.md` (scorecard final), `CLEANUP-PLAN.md`.
- **Acceptation** : scorecard à 10/10 avec preuves (commandes + résultats).

---

## Ordre d'exécution et risques

1. Phase 0 → 1 → 2 → 3 → 5 → 4 (le déploiement dépend d'un compte externe).
2. Risque : installation des navigateurs Playwright en CI (temps) → mise en cache
   et `--only-shell` si nécessaire.
3. Risque : jsdom ne calcule pas les contrastes → le contrôle axe reste E2E
   (navigateur réel), pas en test unitaire.
4. Risque : budget CSS trop serré si la librairie grossit → le script affiche
   l'écart et propose la PR amont, il ne cache pas le problème.

## Résultat attendu

`pnpm verify` vert en local **et** en CI ; `git status` propre ; 0 violation axe ;
0 mot technique dans le site ; budget de performance respecté ; deep links OK.
Là seulement : **10/10 mesuré**.
