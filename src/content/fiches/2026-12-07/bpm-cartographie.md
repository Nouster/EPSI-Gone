---
title: "Processus métier et cartographie du S.I avec BPMN"
week: "2026-12-07"
module: bpm-cartographie
moduleTitle: "Architecture processus métier & cartographie d'un S.I"
kind: cours
instructor: "L.R."
summary: "Modéliser les processus métier en BPMN 2.0, puis relier ces processus aux applications et à l'infrastructure grâce aux quatre vues de l'urbanisation. Deux journées avec un outil BPM, dont une à distance."
tags: [BPMN, BPM, urbanisation, cartographie, TOGAF, ArchiMate, APQC]
askInClass:
  - "Quel outil BPM utiliserons-nous, et pourrons-nous l'utiliser après le cours (licence, version gratuite) ?"
  - "Jusqu'à quel niveau de détail modéliser un processus avant que le schéma devienne illisible ?"
  - "Comment tenir une cartographie à jour dans la durée ? Qui en est responsable dans une DSI ?"
  - "BPMN ou ArchiMate pour présenter une architecture à un comité de direction ?"
quiz:
  - type: qcm
    question: "Dans BPMN 2.0, que représente un losange ?"
    choices: ["Une tâche", "Un événement", "Une passerelle (gateway)", "Un objet de données"]
    answer: 2
    explanation: "Losange = passerelle : divergence ou convergence du flux. Rectangle arrondi = activité. Cercle = événement."
  - type: qcm
    question: "Quelle passerelle choisir quand un seul chemin doit être pris, selon une condition ?"
    choices: ["Parallèle (+)", "Exclusive (X)", "Inclusive (O)", "Basée sur les événements"]
    answer: 1
    explanation: "La passerelle exclusive (XOR) emprunte un seul chemin. La parallèle les active tous ; l'inclusive en active un ou plusieurs."
  - type: qcm
    question: "À quoi servent les couloirs (lanes) dans un diagramme BPMN ?"
    choices: ["À séparer les processus de plusieurs entreprises", "À répartir les activités par acteur ou rôle au sein d'un même participant", "À indiquer les délais", "À représenter les bases de données"]
    answer: 1
    explanation: "Une piscine (pool) représente un participant, souvent une organisation. Ses couloirs (lanes) répartissent les activités par rôle, service ou système."
  - type: qcm
    question: "Entre deux piscines différentes, quel type de flux faut-il utiliser ?"
    choices: ["Un flux de séquence", "Un flux de message", "Une association", "Un flux de données"]
    answer: 1
    explanation: "Le flux de séquence (trait plein) reste dans une piscine. Entre participants, on utilise un flux de message (tirets, cercle à l'origine)."
  - type: qcm
    question: "Dans l'urbanisation classique du S.I, quel est l'ordre des quatre vues, du métier vers la technique ?"
    choices: ["Technique, applicative, fonctionnelle, métier", "Métier, fonctionnelle, applicative, technique", "Fonctionnelle, métier, technique, applicative", "Métier, applicative, fonctionnelle, technique"]
    answer: 1
    explanation: "Vue métier (processus), vue fonctionnelle (blocs de fonctions, indépendants des logiciels), vue applicative (applications et flux), vue technique (infrastructure)."
  - type: qcm
    question: "La métaphore de la « cité » en urbanisation découpe le S.I en…"
    choices: ["Zones, quartiers, îlots", "Couches, tiers, services", "Domaines, sprints, releases", "Pools, lanes, tasks"]
    answer: 0
    explanation: "Zones, puis quartiers, puis îlots : un découpage hiérarchique qui limite les couplages et clarifie les responsabilités."
  - type: qcm
    question: "Que signifie « AS-IS / TO-BE » ?"
    choices: ["Les tests avant et après une livraison", "L'état actuel et l'état cible d'un processus ou d'un S.I", "Les rôles d'un RACI", "Deux versions de BPMN"]
    answer: 1
    explanation: "On modélise l'existant (AS-IS), on l'analyse, puis on conçoit la cible (TO-BE). Le plan de migration fait le lien entre les deux."
  - type: qcm
    question: "Quel langage de l'Open Group sert à modéliser l'architecture d'entreprise sur plusieurs couches (métier, application, technologie) ?"
    choices: ["UML", "BPMN", "ArchiMate", "DMN"]
    answer: 2
    explanation: "ArchiMate est le langage de modélisation associé à TOGAF. BPMN modélise les processus ; DMN, les règles de décision."
  - type: ouverte
    question: "Modélise en mots le processus « demande de congés » : acteurs, étapes, au moins une passerelle et deux événements."
    answer: "Piscine « Entreprise » avec couloirs Salarié, Manager et RH. Événement de début : besoin de congés. Le salarié saisit sa demande ; le manager l'examine. Passerelle exclusive : approuvée ou refusée. Si refusée : notification au salarié, puis événement de fin « demande refusée ». Si approuvée : les RH mettent à jour le solde, le salarié est notifié, événement de fin « congés validés ». Bonus : un événement intermédiaire de type minuteur, avec relance si le manager ne répond pas sous 48 h."
  - type: ouverte
    question: "Pourquoi distinguer la vue fonctionnelle de la vue applicative ?"
    answer: "La vue fonctionnelle décrit ce que le S.I doit faire (gérer les clients, facturer), indépendamment des logiciels. La vue applicative décrit comment c'est réalisé aujourd'hui (CRM X, ERP Y). Les séparer permet de repérer les redondances (deux applications pour une même fonction), les trous fonctionnels, et de remplacer une application sans revoir le besoin."
---

## Objectifs du module

Ce module relie deux mondes : **le métier**, qui pense en processus, et **le S.I**, qui pense en applications et en flux de données. Tu vas apprendre à :

- modéliser un processus en **BPMN 2.0** avec un outil BPM, en respectant les conventions ;
- passer d'un processus AS-IS à un processus TO-BE amélioré ;
- construire une **cartographie du S.I** sur les quatre vues de l'urbanisation ;
- repérer les incohérences : redondances, ruptures de flux, applications orphelines.

## Notions clés et vocabulaire

### BPMN 2.0 en une page

| Élément | Forme | Rôle |
| --- | --- | --- |
| Événement | Cercle (fin : bord épais) | Début, intermédiaire, fin (message, minuteur, erreur…) |
| Activité | Rectangle arrondi | Tâche ou sous-processus |
| Passerelle | Losange | Exclusive X, parallèle +, inclusive O |
| Flux de séquence | Flèche pleine | Ordre des étapes dans une piscine |
| Flux de message | Flèche en tirets | Échange entre piscines |
| Piscine, couloir | Grand rectangle | Participant, puis rôles |
| Objet de données | Feuille cornée | Information utilisée ou produite |

Bonnes pratiques : nommer les activités **verbe + complément** (« Valider la commande »), un seul événement de début par processus simple, refermer chaque passerelle parallèle ouverte, éviter les flèches qui se croisent.

### BPM

Le **Business Process Management** est la démarche complète : modéliser, exécuter (moteur de workflow), superviser, optimiser. Un outil BPM peut aller du simple dessin à l'exécution des processus (Camunda, Bonita, Signavio, Bizagi…).

### Urbanisation et cartographie

- **Les quatre vues** : métier, fonctionnelle, applicative, technique.
- **Zones, quartiers, îlots** : découpage fonctionnel hiérarchique.
- **Règles d'urbanisme** : une donnée a un seul référentiel maître, les échanges passent par des interfaces identifiées, et chaque application a un propriétaire.
- **Matrice processus × applications** : quelle application soutient quelle étape. Elle révèle les doublons et les trous.

## Cadres et référentiels

- **BPMN 2.0**, de l'OMG, normalisé ISO/IEC 19510. Il est accompagné de **DMN** (règles de décision) et **CMMN** (gestion de dossiers).
- **TOGAF** (10ᵉ édition, The Open Group) et sa méthode **ADM** : la phase B correspond à l'architecture métier, la phase C aux systèmes d'information.
- **ArchiMate** : langage multicouche pour l'architecture d'entreprise.
- **APQC Process Classification Framework** : référentiel de processus types, utile pour ne pas partir d'une feuille blanche.
- **CEISAR, Praxeme** : approches françaises de l'urbanisation et de l'architecture d'entreprise.

## Exemples concrets en entreprise

- **Fusion de deux entreprises** : la cartographie applicative montre trois CRM pour une même fonction « gestion de la relation client ». La cible n'en garde qu'un.
- **Dématérialisation des notes de frais** : le BPMN AS-IS montre six allers-retours papier. Le TO-BE automatise la validation sous un seuil, avec un minuteur de relance.
- **Projet RGPD** : on part de la matrice processus × données pour retrouver où circulent les données personnelles.

## Et pour toi, développeur en alternance

- Un BPMN propre est une excellente spécification : les passerelles deviennent des `if`, les événements des webhooks ou des messages, les couloirs des rôles d'autorisation.
- Essaie de dessiner le processus métier principal de ton application en entreprise. C'est un très bon support pour le dossier professionnel et les soutenances.
- Côté code, la cartographie applicative ressemble à un diagramme de contexte **C4** : même logique de niveaux de zoom.
