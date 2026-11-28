# EPSI Gone

Fiches de préparation et quiz pour chaque semaine de cours du M2 EISI DEV (alternance, 2026/2027).

Site : https://nouster.github.io/EPSI-Gone/

## Comment ça marche

1. Chaque dimanche, une tâche planifiée prépare la semaine de cours J+8 : une fiche et un quiz par matière.
2. Elle ajoute les fichiers dans `src/content/` (voir [CONTENU.md](CONTENU.md)) et pousse sur `main`.
3. GitHub Actions valide le contenu, construit le site (Astro + index de recherche Pagefind) et le publie sur GitHub Pages.

La progression aux quiz et aux checklists est enregistrée dans le navigateur, sans compte ni serveur.

## Retours des utilisateurs

Chaque fiche propose « Un retour sur cette fiche ? » : les boutons ouvrent un formulaire de ticket GitHub (`.github/ISSUE_TEMPLATE/`) déjà rempli avec la fiche. Les tickets arrivent avec les étiquettes `retour` et `à trier`, puis sont ajoutés automatiquement au GitHub Project pour être triés.

## Accessibilité

- Objectif WCAG 2.2 niveau AA (essentiel du RGAA).
- Panneau « Affichage » : thème (système, clair, sombre, contraste élevé), taille du texte, police (Atkinson Hyperlegible, Luciole, OpenDyslexic), espacement, largeur de lecture, animations, soulignement des liens, mode examen des quiz.
- `npm run test:a11y` lance axe-core sur toutes les pages, dans les trois thèmes, sur mobile et sur les parcours interactifs. En CI, la moindre violation bloque le déploiement.

## Développer

```bash
npm ci
npm run dev       # http://localhost:4321/EPSI-Gone/
npm run build     # validation + build + index de recherche
npm run test:a11y # tests d'accessibilité (Playwright + axe-core)
npm run preview
```

## Confidentialité

Le site est public : les intervenants n'apparaissent que par leurs initiales, et aucun lien de visio, numéro de salle ou donnée personnelle n'est publié.

## Logo

Logo de l'EPSI (version blanche) utilisé avec l'accord de l'école, dans le cadre d'un projet d'étudiant à but non commercial. Fichiers dans `public/brand/` : sans signature pour l'en-tête, complet pour le pied de page. Le favicon reprend le pictogramme du logo.
