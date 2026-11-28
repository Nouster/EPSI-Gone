# EPSI Gone

Fiches de préparation et quiz pour chaque semaine de cours du M2 EISI DEV (alternance, 2026/2027).

Site : https://nouster.github.io/EPSI-Gone/

## Comment ça marche

1. Chaque dimanche, une tâche planifiée prépare la semaine de cours J+8 : une fiche et un quiz par matière.
2. Elle ajoute les fichiers dans `src/content/` (voir [CONTENU.md](CONTENU.md)) et pousse sur `main`.
3. GitHub Actions valide le contenu, construit le site (Astro + index de recherche Pagefind) et le publie sur GitHub Pages.

La progression aux quiz est enregistrée dans le navigateur, sans compte ni serveur.

## Développer

```bash
npm ci
npm run dev       # http://localhost:4321/EPSI-Gone/
npm run build     # validation + build + index de recherche
npm run preview
```

## Confidentialité

Le site est public : les intervenants n'apparaissent que par leurs initiales, et aucun lien de visio, numéro de salle ou donnée personnelle n'est publié.

## Logo

Le logo « EPSI Gone » est original. Un emplacement est prévu pour un logo officiel (`public/brand/logo-ecole.svg`), à n'ajouter qu'avec l'accord de l'école. Ce projet est personnel et sans lien officiel avec l'école.
