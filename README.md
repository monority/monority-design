# MONORITY Design — v3

Manuel visuel du langage graphique MONORITY : identité, fondations, couleurs.
Le site ne parle que de design ; l'implémentation est documentée dans `AUDIT.md`.

```bash
pnpm install
pnpm dev           # http://localhost:5176 (ou --port 5175)
pnpm test          # 22 tests (logique, composants, garde-fou éditorial)
pnpm test:e2e      # 9 scénarios Playwright + axe-core
pnpm build         # typecheck + build de production
pnpm check:budget  # JS ≤ 90 kB gzip, CSS ≤ 65 kB gzip
pnpm verify        # tout ce qui précède
```

## Structure

- `src/data/` : données canoniques (couleurs, principes, typographie, mouvement,
  navigation) ; `src/lib/` : fonctions pures (contraste, filtrage, routage) ;
  `src/config/routes.ts` : table des pages.
- `src/pages/*/` et `src/components/` : petits composants ; quatre routes
  (`/`, `/foundations`, `/tokens`, `/identity`) via `RouteLink` et l'History API.
- `src/styles/theme.css` applique l'identité MONORITY en redéfinissant les
  variables `--mr-*` de `@monority/ui` ; aucun composant n'est réécrit.
- `src/content.test.tsx` interdit tout terme d'implémentation dans le texte
  affiché : c'est le garde-fou du site « 100 % design ».

## Qualité

- **CI** : `.github/workflows/ci.yml` exécute `pnpm verify` et `pnpm audit` sur
  chaque push/PR ; Node 22, pnpm 9 (versions du `packageManager`).
- **Accessibilité** : 0 violation axe-core sur les 4 routes (E2E).
- **Sécurité** : audit des dépendances, Dependabot, `SECURITY.md`.
- **Budget** : `scripts/check-budget.mjs` échoue si le bundle dépasse 90 kB de
  JS gzip ou 65 kB de CSS gzip. La CSS agglomérée de `@monority/ui` est une
  contrainte amont documentée dans `AUDIT.md`.
- Non-objectifs explicites : i18n, thème clair, MONORITY Type/Icons, publication
  npm du site (`CONCEPT.md` §8).

## Déployer sur Vercel

`vercel.json` définit le framework Vite, `pnpm install --frozen-lockfile`,
`pnpm build` et `outputDirectory: dist`. La règle `rewrites` (`/(.*)` →
`/index.html`) assure les deep links : `/tokens` et `/identity` servent bien
l'application. Vercel sert les fichiers de `dist/assets` avant la rewrite.

Procédure : importer le dépôt dans Vercel, conserver les valeurs détectées,
déployer. Le déploiement réel nécessite le compte du titulaire du projet.

## Références

`CONCEPT.md` (thèse), `CLEANUP-PLAN.md` (nettoyage éditorial), `TEN-TEN-PLAN.md`
(plan qualité), `AUDIT.md` (audits et scorecard).
