# Sécurité

## Périmètre

Site statique, sans compte, sans serveur et sans stockage de données.
Aucune donnée utilisateur n'est envoyée : tout est local au navigateur.
Les seules interactions sont la navigation, la recherche dans la référence
chromatique et la copie de valeurs.

## Signalement

Signale une vulnérabilité au titulaire du projet par canal privé, avec :
version concernée, reproduction, impact et correction proposée. N'ouvre pas
d'issue publique contenant une exploitation détaillée.

## Contrôles

- `pnpm audit --prod` à chaque CI (seuil `high`).
- Dépendances suivies par Dependabot (npm et GitHub Actions, hebdomadaire).
- Aucun `innerHTML`, `eval`, secret ni URL externe dans le code source.
- Accessibilité vérifiée par axe-core sur les quatre routes en E2E.

## Licences

Code MIT, contenus CC BY 4.0, marque MONORITY réservée (voir `NOTICE` du projet
d'origine).
