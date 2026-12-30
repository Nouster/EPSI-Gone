---
title: "Du processus modélisé au processus piloté : analyse, optimisation et cartographie cible"
week: "2027-01-04"
module: bpm-cartographie
moduleTitle: "Architecture processus métier & cartographie d'un S.I"
kind: cours
instructor: "L.R."
summary: "Suite du module de décembre : analyser un processus AS-IS, l'optimiser et le mesurer, modéliser les règles avec DMN, découvrir le process mining, puis construire la cartographie applicative cible. Une matinée en autonomie précède la séance de l'après-midi."
tags: [BPMN, DMN, process mining, TO-BE, urbanisation, cartographie, KPI processus]
askInClass:
  - "Quels indicateurs suivre pour un processus une fois modélisé : durée de cycle, taux de reprise, coût ?"
  - "Le process mining est-il réservé aux grands ERP, ou applicable à une application métier interne ?"
  - "Quand faut-il sortir une règle métier du BPMN pour la mettre dans une table DMN ?"
  - "Comment présenter une cartographie cible et sa trajectoire à un comité de direction ?"
quiz:
  - type: qcm
    question: "Dans un processus, que mesure la « durée de cycle » ?"
    choices: ["Le temps passé à travailler sur le dossier uniquement", "Le temps total entre le début et la fin du processus, attentes comprises", "Le nombre d'étapes", "Le temps de réponse du serveur"]
    answer: 1
    explanation: "La durée de cycle inclut les attentes. Le rapport temps de travail / durée de cycle donne l'efficacité du flux, souvent très faible, comme vu en Lean IT."
  - type: qcm
    question: "À quoi sert DMN (Decision Model and Notation) ?"
    choices: ["À modéliser les flux de messages", "À modéliser des règles de décision, souvent sous forme de tables", "À dessiner l'infrastructure", "À planifier un projet"]
    answer: 1
    explanation: "DMN, de l'OMG, sort les règles métier du schéma BPMN : une tâche de type « règle métier » appelle une table de décision, plus facile à maintenir."
  - type: qcm
    question: "Le process mining reconstitue un processus à partir…"
    choices: ["D'entretiens avec les utilisateurs", "Des journaux d'événements des applications (identifiant du cas, activité, horodatage)", "Du code source", "Des organigrammes"]
    answer: 1
    explanation: "Il analyse les traces réelles et révèle le processus tel qu'il se déroule, avec ses variantes et ses boucles, souvent loin du processus théorique."
  - type: qcm
    question: "Parmi ces optimisations TO-BE, laquelle supprime une activité sans valeur ajoutée ?"
    choices: ["Ajouter une validation supplémentaire", "Supprimer la ressaisie d'une donnée déjà présente dans le CRM grâce à une interface", "Imprimer le dossier", "Ajouter un couloir"]
    answer: 1
    explanation: "La ressaisie est un gaspillage typique. L'intégration entre applications, définie dans la cartographie cible, l'élimine."
  - type: qcm
    question: "Dans une table de décision DMN, la politique de résultat « U » (Unique) signifie…"
    choices: ["Plusieurs règles peuvent s'appliquer", "Une seule règle au plus peut correspondre à une entrée donnée", "La première règle gagne", "Les résultats sont additionnés"]
    answer: 1
    explanation: "U impose des règles qui ne se chevauchent pas. F (First) prend la première qui correspond ; C (Collect) les rassemble toutes."
  - type: qcm
    question: "Qu'est-ce qu'une trajectoire d'urbanisation ?"
    choices: ["Le planning des formations", "La suite d'états intermédiaires et de projets qui mène de la cartographie actuelle à la cible", "Un diagramme de flux réseau", "Un synonyme de BPMN"]
    answer: 1
    explanation: "On ne passe pas d'un coup de l'AS-IS au TO-BE : la trajectoire découpe la transformation en étapes cohérentes, financées et priorisées."
  - type: qcm
    question: "Quel type d'événement BPMN modélise une relance si le manager n'a pas répondu sous 48 h ?"
    choices: ["Un événement de fin", "Un événement minuteur en bordure (boundary) non interrompant", "Une passerelle parallèle", "Un objet de données"]
    answer: 1
    explanation: "Un minuteur attaché à la tâche déclenche la relance. En bordure non interrompante (cercle en pointillés), la tâche continue pendant la relance."
  - type: qcm
    question: "Quelle matrice aide le plus à repérer les doublons applicatifs ?"
    choices: ["Matrice impact × urgence", "Matrice fonctions × applications", "Matrice RACI", "Matrice SWOT"]
    answer: 1
    explanation: "Deux applications sur la même fonction signalent un doublon ; une fonction sans application, un trou fonctionnel."
  - type: ouverte
    question: "Tu as modélisé le processus AS-IS « traitement d'une commande ». Décris ta démarche pour proposer un TO-BE argumenté."
    answer: "Mesurer l'existant (durée de cycle, volumes, taux d'erreur ou de reprise) ; repérer les gaspillages (attentes, ressaisies, validations redondantes, allers-retours) ; questionner chaque activité (valeur pour le client ?) ; extraire les règles en DMN ; automatiser là où c'est pertinent (intégrations, workflow) ; modéliser le TO-BE ; chiffrer les gains attendus et les indicateurs de suivi ; identifier les impacts applicatifs dans la cartographie et la conduite du changement."
---

## Objectifs du module

En décembre, tu as appris à **modéliser** en BPMN et à construire les quatre vues de la cartographie. Cette séance passe à l'**analyse** et à la **cible** :

- mesurer un processus et repérer ses gaspillages ;
- concevoir un TO-BE argumenté et chiffré ;
- externaliser les règles métier avec **DMN** ;
- découvrir le **process mining** ;
- dériver la cartographie applicative cible et sa trajectoire.

## Notions clés et vocabulaire

- **Indicateurs de processus** : durée de cycle, temps de traitement, taux de premier passage réussi, taux de reprise, coût par dossier, volume.
- **Analyse à valeur ajoutée** : activité à valeur pour le client, nécessaire sans valeur (réglementaire), sans valeur (à supprimer).
- **Simulation** : la plupart des outils BPM permettent de rejouer un processus avec des durées et des volumes pour repérer les goulots.
- **DMN** : tables de décision, politiques de résultat (U, F, A, C…), langage d'expression FEEL.
- **Process mining** : journal d'événements, découverte, vérification de conformité, analyse des variantes.
- **Exécution** : un moteur BPM (Camunda, Bonita, Flowable) peut exécuter le BPMN directement.
- **Cartographie cible**, **trajectoire**, **feuille de route**.

### Du TO-BE à la cartographie cible

| Constat dans le processus | Conséquence dans la cartographie |
| --- | --- |
| Ressaisie entre deux outils | Nouvelle interface ou référentiel maître unique |
| Validation sur papier | Module de workflow dans une application existante |
| Règle métier complexe codée en dur | Service de décision dédié (DMN) |
| Deux outils pour la même fonction | Rationalisation, décommissionnement |

## Cadres et référentiels

- **BPMN 2.0** et **DMN 1.5** (OMG).
- **TOGAF** (10ᵉ édition) : phases E et F de l'ADM (opportunités et solutions, planification de la migration) pour construire la trajectoire.
- **ArchiMate** : vue de migration (plateaux et écarts).
- **IEEE 1849 (XES)** : format standard des journaux d'événements pour le process mining.
- **Lean** et **Six Sigma** : lien direct avec le module Lean IT de décembre.

## Exemples concrets en entreprise

- Un assureur analyse ses déclarations de sinistre avec le process mining : 40 % des dossiers passent par une boucle de demande de pièces complémentaires. Un formulaire guidé en amont divise la boucle par deux.
- Une banque sort ses règles d'octroi de crédit du code vers des tables DMN : les équipes métier les ajustent sans attendre une version du logiciel.

## Et pour toi, développeur en alternance

- Les journaux de ton application (identifiant du dossier, action, horodatage) sont exploitables en process mining : pense à bien les structurer.
- Une table DMN est une spécification testable : chaque ligne donne un cas de test.
- Le TO-BE est un excellent cadre pour justifier une évolution technique devant le métier.

## Matinée en autonomie (jeudi, 8 h-12 h)

Checklist d'avancement avant la séance de l'après-midi :

- [ ] Reprendre le processus AS-IS modélisé en décembre et vérifier les conventions BPMN (nommage, passerelles refermées, événements).
- [ ] Estimer pour chaque activité sa durée et le temps d'attente, puis calculer la durée de cycle.
- [ ] Classer les activités : à valeur, nécessaires sans valeur, sans valeur.
- [ ] Repérer au moins une règle métier à extraire dans une table DMN et la rédiger.
- [ ] Modéliser un premier TO-BE et lister les gains attendus.
- [ ] Noter les impacts sur la cartographie applicative (interfaces, applications à créer ou retirer).
- [ ] Préparer deux ou trois questions sur l'outil BPM pour l'après-midi.
