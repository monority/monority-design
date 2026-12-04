# MONORITY Design — concept v3

**Nom de concept :** *Clarté progressive*
**Version :** 0.1.0 · **Statut :** proposition à valider

## 1. Thèse

MONORITY est un système visuel d'interface **sombre, technique et éditorial**. Sa
signature ne vient pas d'une accumulation d'effets : elle vient d'une seule
idée géométrique — le **losange progressif** — et d'un seul accent — l'**orange
de marque**. Tout le reste est neutre, structuré et silencieux.

La règle directrice : **une seule chose capte l'attention à la fois**. Quand
tout s'éclaire, plus rien ne guide. L'orange est donc un outil de décision,
pas une décoration.

## 2. Les cinq principes

| # | Principe | Traduction concrète |
|---|---|---|
| 01 | **Sombre par défaut** | Canvas `#080808`, surfaces en niveaux discrets ; la lumière = l'information. |
| 02 | **Accent minoritaire** | `#F07832` réservé à l'action principale, au focus et aux jalons de marque ; 5 à 10 % des zones actives. |
| 03 | **Géométrie constructive** | Le losange progressif (15:22) et deux familles d'angles seulement : 45° et 34°/56°. |
| 04 | **Hiérarchie typographique** | Une famille pour le display et le texte, une pour les données techniques ; la taille et la graisse portent le niveau. |
| 05 | **Comportement sobre** | Transitions courtes (120–200 ms), respect de `prefers-reduced-motion`, focus toujours visible. |

## 3. Couleur

### Rôles

| Rôle | Valeur | Usage |
|---|---|---|
| Canvas | `#080808` | fond global |
| Surface | `#101010` | cartes, panneaux |
| Surface élevée | `#1E1E1E` | panneaux superposés, états actifs |
| Bordure discrète / forte | `#292929` / `#3D3D3D` | séparations |
| Texte principal / secondaire / atténué | `#FFFFFF` / `#B8B8B8` / `#A0A0A0` | hiérarchie de lecture |
| Accent | `#F07832` | action, focus, signature |
| Accent clair (focus) | `#F8C4A3` | anneau de focus sur fond sombre |
| Succès / avertissement / erreur / info | `#4CC38A` / `#E5B93C` / `#ED6A6A` / `#6CA8FF` | états fonctionnels — jamais l'accent |

### Interdits

- L'orange ne code **jamais** un état fonctionnel.
- Ne pas colorer tous les contrôles en orange : un seul primary par zone.
- Ne pas utiliser la couleur comme seul porteur de sens (icône + libellé obligatoires).
- Le jaune d'avertissement et l'orange de marque ne se côtoient pas comme seuls
  différenciateurs.

## 4. Géométrie

Deux constructions canoniques sur grille 24 :

- **régulier** : `M12 1 23 12 12 23 1 12 Z` — axes à 45°, repères techniques ;
- **progressif** : `M12 1 19.5 12 12 23 4.5 12 Z` — 22 × 15, angle ≈ 34°/56°,
  forme signature (verticalité progressive).

Le chamfer (coin coupé à 45°, 8 px) est réservé aux surfaces de marque, un ou
deux coins adjacents maximum. Le losange est **interdit comme forme de
contrôle** (boutons, champs, cases).

## 5. Typographie

| Rôle | Famille | Taille / interligne | Graisse |
|---|---|---|---|
| Display | Space Grotesk | 64 / 1.05 (−0.02em) | 700 |
| Titre 1 | Space Grotesk | 48 / 1.10 | 700 |
| Titre 2 | Space Grotesk | 36 / 1.15 | 600 |
| Corps | Space Grotesk | 16 / 1.50 | 400 |
| Données / code | JetBrains Mono | 13 / 1.50 | 400 |

Space Grotesk et JetBrains Mono sont des **variables d'attente** : le contrat
`font.family.*` permet de brancher MONORITY Type plus tard sans toucher aux
composants. Chiffres tabulaires pour les données alignées.

## 6. Mouvement

| Situation | Durée | Courbe |
|---|---|---|
| État de contrôle | 120 ms | `ease-out` |
| Entrée de panneau | 180 ms | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Boucle décorative | 2,4 s | linéaire, opacité faible |

`prefers-reduced-motion: reduce` supprime toute animation non essentielle.
Aucun glow sur les ressources fonctionnelles ; la profondeur vient des plans,
des bordures et de l'occlusion.

## 7. Implémentation

Le site est construit avec **`@monority/ui`** (React 19, TypeScript strict).
L'identité MONORITY est appliquée comme une couche de thème au-dessus des
variables de la librairie (`--mr-*`), sans modifier le code des composants.
Le composant n'est jamais redessiné : il est **recoloré par les tokens**.

```tsx
import '@monority/ui/styles.css'
import { ThemeProvider, Button } from '@monority/ui'

<ThemeProvider>
  <Button variant="primary">Signaler</Button>
</ThemeProvider>
```

## 8. Limites assumées

- MONORITY Type et MONORITY Icons restent des produits séparés (non livrés ici).
- Thème clair non défini : le concept est dark-first.
- Le losange n'est pas un bouton, une case à cocher ni un pictogramme générique.
- Le site est une démonstration éditoriale, pas un package distribuable.
