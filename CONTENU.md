# Contrat de contenu

Ce document décrit le format que **doit** respecter tout contenu ajouté au site, par une personne ou par la tâche planifiée hebdomadaire. Le build échoue si une règle n'est pas respectée, et rien n'est alors déployé.

## Arborescence

```
src/content/
  weeks/
    2026-12-07.yaml          ← une semaine = un fichier, nommé par la date du lundi
  fiches/
    2026-12-07/              ← un dossier par semaine
      lean-it.md             ← une fiche par matière de la semaine
      strategie-si.md
```

## Semaine : `weeks/AAAA-MM-JJ.yaml`

```yaml
start: "2026-12-07"            # lundi, identique au nom du fichier
note: "Lundi férié"            # facultatif
days:
  - date: "2026-12-07"
    slots:
      - start: "09:00"
        end: "17:00"
        subject: "Atelier Lean IT"         # libellé de l'emploi du temps
        instructor: "D.P."                 # INITIALES UNIQUEMENT, jamais de nom complet
        mode: presentiel                   # presentiel | distanciel
        kind: cours                        # cours | projet | jury | vie
        fiche: "2026-12-07/lean-it"        # obligatoire sauf pour kind: vie
```

- `kind: projet` : autonomie, coaching, MSPR, projet Open Innovation.
- `kind: jury` : soutenances.
- `kind: vie` : vie de classe, conseil pédagogique, rattrapage. Pas de fiche.
- Plusieurs créneaux peuvent pointer vers la même fiche.

## Fiche : `fiches/AAAA-MM-JJ/<slug>.md`

```markdown
---
title: "Titre explicite de la fiche"
week: "2026-12-07"               # = nom du dossier
module: lean-it                  # slug stable sur toute l'année (regroupe les fiches d'un module)
moduleTitle: "Amélioration continue – Lean IT"
kind: cours                      # cours | projet | jury
instructor: "D.P."               # facultatif, initiales uniquement
summary: "20 à 320 caractères, affichés sur les cartes et en tête de fiche."
tags: [Lean, Kanban]
askInClass:
  - "Question pertinente à poser en cours"
quiz:
  - type: qcm
    question: "…"
    choices: ["A", "B", "C", "D"]    # 2 à 6 choix
    answer: 1                        # index du bon choix, à partir de 0
    explanation: "Pourquoi c'est la bonne réponse."
  - type: ouverte
    question: "…"
    answer: "Éléments de réponse attendus."
---

## Objectifs du module
## Notions clés et vocabulaire
## Cadres et référentiels
## Exemples concrets en entreprise
## Et pour toi, développeur en alternance
```

### Règles par type

- **cours** : 8 à 10 questions (QCM, plus une ou deux ouvertes), avec les sections ci-dessus. Les titres `##` alimentent le sommaire.
- **projet** : pas de quiz obligatoire ; une checklist d'avancement (`- [ ]`) et les points à préparer.
- **jury** : structure de présentation, questions probables du jury, pièges à éviter. Quiz facultatif.

### Modules déjà utilisés

Réutilise ces slugs pour qu'une matière reste regroupée sur l'année :

| slug | module |
| --- | --- |
| `gouvernance-performance-si` | Gouvernance et performance d'un S.I |
| `ingenierie-besoins` | Ingénierie des besoins |
| `audit-securite-si` | Audit et contrôle de la sécurité d'un S.I |
| `workshop` | Workshop |
| `cahier-des-charges` | Cahiers des charges techniques et fonctionnels |
| `creativite-innovation` | Créativité et innovation numérique |
| `strategie-si` | Élaboration d'une stratégie S.I |
| `open-innovation` | Projet Open Innovation |
| `lean-it` | Amélioration continue – Lean IT |
| `bpm-cartographie` | Architecture processus métier & cartographie d'un S.I |
| `pilotage-projet` | Pilotage d'un projet (approche classique) |
| `informatique-responsable-rse` | Informatique responsable & RSE |

## Règles d'accessibilité du contenu

- Pas de titre `#` dans le corps : la page fournit le titre principal, le corps commence à `##`, puis `###`, sans sauter de niveau.
- Chaque colonne d'un tableau a un en-tête non vide.
- Pas d'information portée seulement par la couleur, une forme ou un emoji.
- Des intitulés de liens explicites (jamais « ici » ou « cliquez »).
- Les sigles sont développés à leur première apparition.

## Vérifier avant de pousser

```bash
npm ci
npm run build       # valide le schéma et la cohérence, puis construit le site
npm run test:a11y   # tests d'accessibilité axe-core (nécessite Playwright et Chromium)
```
