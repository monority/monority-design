# MONORITY Design — v3

Nouveau projet propre : le concept **« Clarté progressive »**, implémenté avec
la bibliothèque réelle **`@monority/ui`** (pas un kit interne dupliqué).

```bash
pnpm install
pnpm dev          # http://localhost:5176 (ou --port 5175)
pnpm build        # typecheck + build de production
pnpm test         # 12 tests
```

## Principe d'implémentation

- `src/styles/theme.css` redéfinit les variables `--mr-*` de la bibliothèque
  sur `:root` pour appliquer l'identité MONORITY (canvas `#080808`, accent
  `#F07832`). Aucun composant n'est réécrit.
- Les composants sont importés **par sous-chemin** (`@monority/ui/button`,
  `@monority/ui/card`…) pour éviter de charger toute la librairie.
- `src/data/` contient les données canoniques (couleurs, principes,
  typographie, mouvement, navigation) ; `src/lib/` les fonctions pures
  (contraste, filtrage, navigation) ; `src/config/routes.ts` la table des pages.
- Les sections de pages sont de petits composants dans `src/pages/*/` et
  `src/components/`. Le site ne parle que de design : aucun contenu sur la
  stack ou sur un produit voisin (voir `CLEANUP-PLAN.md`).
- La page **Identité** (`/identity`) présente la signature MONORITY : fond
  sombre, accent unique, losange progressif et proportion d'usage. Les couleurs
  sont affichées avec `ColorSwatch`, sans catalogue externe.
- `CONCEPT.md` documente la thèse et les règles ; `AUDIT.md` consigne
  l'audit code/logique/performance ; `CLEANUP-PLAN.md` le nettoyage éditorial.

Le site est statique, en français, dark-first. Le routage utilise l'History API
(URL propres : `/tokens`, `/identity`) via le composant `RouteLink` ; le fichier
`public/_redirects` assure le repli vers `index.html` sur les hébergements
statiques compatibles. MONORITY Type et MONORITY Icons restent des produits
séparés.
