# Plan de nettoyage — site « 100 % design »

**Statut : EXÉCUTÉ.** Décisions validées puis appliquées : Composants supprimé,
Thèmes remplacé par Identité, badge de version retiré, copie conservée.
Résultat : 4 routes, 12 tests, 0 classe/export mort, 0 terme technique dans
les textes visibles. Détails dans `AUDIT.md` §7.

**Objectif.** Le site ne parle plus que du langage visuel MONORITY : principes,
valeurs, règles et spécimens. Toute mention d'implémentation, de stack, de
bibliothèque tierce ou d'un autre produit disparaît du contenu visible.

**Règle d'or.** Une phrase visible doit répondre à : *« quelle décision de design
est décrite ? »*. Sinon elle sort. Les imports et le code source restent
techniques — seul le **discours affiché** est concerné.

---

## 1. Inventaire (état actuel)

| Élément | Verdict | Raison |
|---|---|---|
| Page **Thèmes** (`/themes`) | **Remplacer par « Identité »** (décidé) | Catalogue des 7 thèmes de `@monority/ui` / `ui.monority.dev`, pas du design MONORITY |
| Page **Composants** (`/components`) | **Supprimer** (décidé) | Montre des contrôles de librairie, pas des règles de design |
| Callout « Ce que ce projet n'est pas » (Overview) | **Retirer** | Parle de npm, bibliothèque, `@monority/ui` |
| Hero : badges `React 19`, `TypeScript strict`, phrase « implémenté avec @monority/ui » | **Retirer** | Stack technique, aucun intérêt design |
| Footer : « Construit avec @monority/ui · MIT » | **Réécrire** | → « Manuel visuel · Contenus CC BY 4.0 » |
| `DemoFrame` : badge `@monority/ui` | **Retirer** | Étiquette d'implémentation |
| `Foundations` lead : « que les composants consomment… » | **Réécrire** | → « que chaque application respecte sans les réécrire » |
| `ColorsSection` : « un seul bouton primary » | **Réécrire** | → « une seule action principale par zone » |
| `TypographySection` spécimen `--mr-accent-solid: #F07832` | **Réécrire** | → spécimen typographique neutre (`0123456789`, chiffres tabulaires) |
| `NavigationDemo` : « les motifs de la librairie restent inchangés… » | **Réécrire** | → règle de composition MONORITY |
| Page **Tokens** | **Conserver, renommer** | « Référence chromatique » : hex + contrastes = spécification de design ; retirer le vocabulaire de code |
| Fondations (Couleur, Géométrie, Typographie, Mouvement) | **Conserver** | Cœur du sujet ; nettoyer les mots « composant/token technique » |
| Overview (manifeste, 5 principes, index) | **Conserver** | Pur design ; retirer les 3 éléments techniques ci-dessus |
| Badge de version `v0.1` (header/footer) | **À trancher** | Métadonnée documentaire, pas design — recommendation : remplacer par « Référence v0.1 » ou retirer |
| Boutons « Copier » (couleurs/tokens) | **À trancher** | Utilitaire de consultation, pas du discours ; recommendation : conserver |
| `README.md`, `AUDIT.md`, `CONCEPT.md`, code source | **Ne pas toucher** | Docs de développement, pas contenu du site |

---

## 2. Phases

### Phase 1 — Remplacer la page Thèmes par « Identité »
- Supprimer `src/pages/Themes.tsx`, `src/components/theme/`,
  `src/data/ui-themes.ts`, `src/hooks/useThemeTokens.ts`,
  `src/styles/themes.css`, `src/data/ui-themes.test.ts`.
- Créer `src/pages/Identity.tsx` (route `/identity`) : dark-first, accent
  unique, valeurs de marque, règles d'usage — avec `ColorSwatch` et `Card`.
- Retirer `/themes`, ajouter `/identity` dans `routes.ts`, `router.ts`, `NAV` ;
  adapter les tests de route (4 routes).
- Effet attendu : `ThemeScope` n'est plus importé depuis la racine du paquet
  → **environ −5,5 kB JS** et suppression d'un bundle CSS inutile.
- Mettre à jour README et AUDIT (section 2bis devient obsolète).

### Phase 2 — Réécrire le discours (pages conservées)
- `src/pages/overview/Hero.tsx` : retirer les 2 badges techniques et la mention
  d'implémentation ; CTA « Voir les applications » si la page est transformée.
- `src/pages/Overview.tsx` : supprimer le Callout « Ce que ce projet n'est pas ».
- `src/pages/Foundations.tsx`, `ColorsSection.tsx`, `TypographySection.tsx`,
  `MotionSection.tsx` : vocabulaire design uniquement (voir tableau).
- `src/App.tsx` : footer limité à une information de licence ; badge de version selon décision.
- `src/components/DemoFrame.tsx` : retirer le badge `@monority/ui`.

### Phase 3 — Supprimer la page Composants (décidé)
- Supprimer `src/pages/Components.tsx` et tout `src/demos/` (4 démos).
- Retirer `/components` de `routes.ts`, `router.ts` et `NAV`.
- Supprimer `src/components/DemoFrame.tsx` devenu orphelin et les classes CSS
  `mn-demo*`, `mn-callouts`, `mn-form-grid` devenues inutiles.
- Adapter le CTA du hero : « Voir les composants » → « Référence chromatique ».

### Phase 4 — Tokens → Référence chromatique
- Titre/kicker : « 03 · Référence chromatique », lead centré sur les rôles et
  les ratios WCAG.
- Remplacer les libellés `bg-canvas`, `accent-solid`, etc. par des noms de rôles
  français (« Fond », « Surface », « Accent », « Texte principal »).
- Conserver les hex et les ratios (spécification design) ; garder les boutons
  de copie si décision « conserver ».

### Phase 5 — Vérification
- `pnpm typecheck`, `pnpm test`, `pnpm build`.
- Contrôle éditorial automatisé : aucun des mots
  `@monority/ui|React|TypeScript|npm|ThemeScope|ColorSwatch|librairie|bibliothèque|implémenté|composant`
  dans les littéraux de chaînes visibles (`grep` sur `src/**/*.tsx`).
- Contrôle navigateur : toutes les routes restantes, aucun lien mort, aucun
  débordement responsive, 0 erreur JS.
- Contrôle dead code : 0 export inutilisé, 0 classe CSS inutilisée.

---

## 3. Décisions validées

1. **Page Composants** → **supprimée** (route, navigation et `src/demos/`).
2. **Page Thèmes** → **remplacée** par une page « Identité » unique, strictement
   MONORITY (sombre + orange), sans catalogue externe.
3. **Badge de version `v0.1`** → **retiré** du header, du footer et du hero.
4. **Boutons Copier** → **conservés** comme outil de consultation.

## 4. Résultat attendu

Un manuel en **4 sections** : Vue d'ensemble · Fondations · Référence
chromatique · Identité. Aucune phrase sur la stack, la bibliothèque, le build
ou un produit voisin. Le code reste component-only ; seul le contenu édité
change. Effet attendu : retrait de l'import racine de `ThemeScope` (≈ −5,5 kB JS)
et suppression des démos et de la scène de thèmes.
