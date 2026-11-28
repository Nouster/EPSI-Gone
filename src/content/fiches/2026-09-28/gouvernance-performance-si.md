---
title: "Gouverner le S.I : qui décide, comment, et selon quels principes"
week: "2026-09-28"
module: gouvernance-performance-si
moduleTitle: "Gouvernance et performance d'un S.I"
kind: cours
instructor: "N.L.-R."
summary: "Ouverture du module : distinguer gouvernance et management, connaître les grands référentiels (COBIT, ISO 38500, ITIL) et les instances de décision d'une DSI. La classe inversée du vendredi s'appuie dessus."
tags: [gouvernance, COBIT, ISO 38500, ITIL, RACI, DSI]
askInClass:
  - "Dans une entreprise de taille moyenne sans comité de gouvernance formel, par quoi commencer ?"
  - "Comment la gouvernance du S.I s'articule-t-elle avec celle des données et celle de l'IA ?"
  - "Quel référentiel les recruteurs attendent-ils sur un CV de futur chef de projet ou architecte ?"
quiz:
  - type: qcm
    question: "Selon COBIT, quelle est la différence entre gouvernance et management ?"
    choices: ["Aucune, ce sont des synonymes", "La gouvernance évalue, oriente et surveille ; le management planifie, construit, exécute et contrôle", "La gouvernance est technique, le management est financier", "Le management fixe la stratégie, la gouvernance l'exécute"]
    answer: 1
    explanation: "Gouvernance : EDM (évaluer, diriger, surveiller), portée par la direction. Management : APO, BAI, DSS, MEA, porté par la DSI et ses équipes."
  - type: qcm
    question: "Quelle norme internationale énonce six principes de gouvernance de l'informatique à destination des dirigeants ?"
    choices: ["ISO 9001", "ISO/IEC 27001", "ISO/IEC 38500", "ISO/IEC 20000"]
    answer: 2
    explanation: "ISO/IEC 38500 : responsabilité, stratégie, acquisition, performance, conformité, comportement humain. ISO 20000 porte sur la gestion des services, ISO 27001 sur la sécurité."
  - type: qcm
    question: "Dans une matrice RACI, combien de « A » (Accountable) doit-il y avoir par activité ?"
    choices: ["Aucun", "Exactement un", "Au moins deux", "Autant que de R"]
    answer: 1
    explanation: "Un seul responsable final (A) par activité, sinon personne ne l'est vraiment. Il peut y avoir plusieurs R (réalisateurs)."
  - type: qcm
    question: "Quelle organisation édite ITIL aujourd'hui ?"
    choices: ["ISACA", "PeopleCert", "The Open Group", "PMI"]
    answer: 1
    explanation: "ITIL appartient à PeopleCert (qui a racheté Axelos). La version la plus récente, ITIL (Version 5), est sortie en février 2026."
  - type: qcm
    question: "Que signifie l'acronyme DSI ?"
    choices: ["Direction des systèmes d'information", "Département sécurité informatique", "Direction stratégique et innovation", "Délégation au service informatique"]
    answer: 0
    explanation: "La DSI, dirigée par le DSI ou CIO, porte le S.I de l'entreprise. Elle est souvent rattachée à la direction générale ou à la direction financière."
  - type: qcm
    question: "Lequel de ces éléments relève de la gouvernance plutôt que de l'exploitation ?"
    choices: ["Redémarrer un serveur", "Arbitrer le budget entre projets", "Corriger un bug", "Créer un compte utilisateur"]
    answer: 1
    explanation: "Arbitrer les investissements, c'est décider de l'orientation du S.I : c'est le cœur de la gouvernance."
  - type: qcm
    question: "Les trois finalités de la gouvernance selon COBIT sont…"
    choices: ["Coût, délai, qualité", "Création de valeur : réaliser les bénéfices, optimiser les risques, optimiser les ressources", "Disponibilité, intégrité, confidentialité", "Planifier, faire, vérifier"]
    answer: 1
    explanation: "Les trois volets de la création de valeur selon COBIT : bénéfices, risques, ressources."
  - type: qcm
    question: "Dans une classe inversée, ce qui est attendu de toi, c'est…"
    choices: ["D'écouter un cours magistral", "D'étudier le contenu avant la séance, pour consacrer le temps ensemble à des exercices et des échanges", "De rendre un devoir noté", "De présenter seul un chapitre"]
    answer: 1
    explanation: "Le principe : la théorie à la maison, la pratique en classe. D'où l'importance de préparer en amont."
  - type: ouverte
    question: "Décris une instance de gouvernance que tu as vue (ou supposes) dans ton entreprise : qui y participe, quelles décisions y sont prises, à quel rythme ?"
    answer: "Exemples : comité de direction S.I (trimestriel, direction générale, DSI et métiers, arbitrage budgétaire et priorités) ; comité d'architecture (mensuel, validation des choix techniques) ; comité de pilotage d'un projet (point d'avancement, risques, décisions de périmètre) ; CAB ou comité des changements (hebdomadaire, autorisation des mises en production)."
  - type: ouverte
    question: "Pourquoi une entreprise aurait-elle besoin d'un référentiel comme COBIT plutôt que de « bon sens » ?"
    answer: "Vocabulaire commun entre DSI, métiers et auditeurs ; couverture exhaustive (on n'oublie pas de domaine) ; bonnes pratiques éprouvées ; base d'audit et de conformité (SOX, NIS2…) ; mesure de maturité et comparaison dans le temps. À nuancer : un référentiel s'adapte, il ne s'applique pas à la lettre."
---

## Objectifs du module

Ce module ouvre un fil rouge de l'année : **comment une entreprise décide de ce que fait son S.I et vérifie que c'est utile**. La suite a eu lieu le 19 novembre (pilotage de la performance), et janvier abordera ITIL et les SLA.

- Distinguer **gouvernance** (décider, orienter, contrôler) et **management** (exécuter).
- Connaître les référentiels de gouvernance et leur périmètre.
- Identifier les acteurs et les instances de décision.
- Comprendre ce qu'on attend d'une classe inversée (vendredi).

## Notions clés et vocabulaire

### Gouvernance et management

| Aspect | Gouvernance | Management |
| --- | --- | --- |
| Qui | Conseil, direction générale, comités | DSI, responsables d'équipes |
| Quoi | Évaluer, diriger, surveiller (EDM) | Planifier, construire, exécuter, surveiller |
| Question | Fait-on les bonnes choses ? | Fait-on bien les choses ? |

### Les acteurs

- **DSI / CIO** : responsable du S.I. **CTO** : orienté technologie et produit. **CDO** : données (ou numérique).
- **RSSI / CISO** : sécurité. **DPO** : protection des données personnelles (RGPD).
- **Métiers** : propriétaires des processus et des besoins. **Contrôle interne** et **audit** : vérifient.

### Les instances classiques

Comité stratégique S.I, comité d'architecture, comités de pilotage de projets, comité des changements (CAB), comité de sécurité.

### Outils

- **RACI** : *Responsible* (réalise), *Accountable* (rend des comptes, un seul), *Consulted*, *Informed*.
- **Charte informatique** et **politiques** : règles applicables à tous.
- **Tableau de bord** : indicateurs pour surveiller (vu en novembre).

## Cadres et référentiels

- **COBIT 7** (ISACA, lancé le 27 octobre 2026, après ce cours) : succède à COBIT 2019, consultable jusqu'au 31 décembre 2027. Domaines EDM (gouvernance) ; APO, BAI, DSS, MEA (management).
- **ISO/IEC 38500** : six principes de gouvernance pour les dirigeants.
- **ITIL (Version 5)** (PeopleCert, février 2026) : gestion des services et des produits numériques.
- **ISO/IEC 20000-1** : norme certifiable de gestion des services IT.
- **Val IT, Risk IT** : intégrés dans COBIT, pour la valeur et les risques.

## Exemples concrets en entreprise

- Une banque doit démontrer à son régulateur que le S.I est maîtrisé : COBIT sert de grille d'audit.
- Une ETI crée un comité d'architecture après avoir accumulé trois technologies de front-end différentes.
- Une DSI publie un RACI de la mise en production pour clarifier qui valide entre développeurs, ops et métier.

## Et pour toi, développeur en alternance

- Repère les instances de ton entreprise : qui valide une mise en production, qui arbitre une priorité ?
- Ton ticket qui attend une validation « en comité » n'est pas de la bureaucratie gratuite : c'est de la gouvernance. Comprendre sa logique t'aide à la fluidifier.
