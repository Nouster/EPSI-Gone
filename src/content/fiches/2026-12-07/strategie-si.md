---
title: "Construire un schéma directeur : de la stratégie d'entreprise à la feuille de route S.I"
week: "2026-12-07"
module: strategie-si
moduleTitle: "Élaboration d'une stratégie S.I"
kind: cours
instructor: "H.G."
summary: "Deuxième journée du module (après celle du 18 novembre) : on passe du diagnostic à la cible. Alignement stratégique, portefeuille de projets, priorisation, feuille de route et gouvernance du schéma directeur."
tags: [schéma directeur, alignement, portefeuille, roadmap, COBIT, SWOT, PESTEL]
askInClass:
  - "Combien de temps dure en pratique l'élaboration d'un schéma directeur, et qui y participe côté métier ?"
  - "Comment concilier une feuille de route sur trois ans avec des équipes qui travaillent en agile, sprint par sprint ?"
  - "Quels critères utiliser pour arbitrer entre un projet réglementaire obligatoire et un projet à fort ROI ?"
  - "Comment le passage à COBIT 7 change-t-il la façon d'aligner S.I et stratégie ?"
quiz:
  - type: qcm
    question: "Quel modèle de Henderson et Venkatraman décrit l'alignement entre stratégie d'entreprise et stratégie S.I ?"
    choices: ["Le modèle SAM (Strategic Alignment Model)", "Le modèle de Porter", "La matrice BCG", "Le modèle de Nolan"]
    answer: 0
    explanation: "Le SAM croise quatre domaines (stratégie business, stratégie IT, organisation, infrastructure IT) selon deux axes : l'adéquation stratégique et l'intégration fonctionnelle."
  - type: qcm
    question: "Quel livrable traduit la stratégie S.I en projets planifiés sur plusieurs années ?"
    choices: ["Le cahier des charges", "Le schéma directeur et sa feuille de route", "Le plan de continuité", "Le contrat de service (SLA)"]
    answer: 1
    explanation: "Le schéma directeur fixe la cible (en général à trois à cinq ans) et la feuille de route ordonne les projets pour l'atteindre."
  - type: qcm
    question: "La matrice SWOT croise…"
    choices: ["Coûts et délais", "Forces et faiblesses internes, opportunités et menaces externes", "Processus et applications", "Risques et contrôles"]
    answer: 1
    explanation: "Strengths, Weaknesses (internes) ; Opportunities, Threats (externes). Le PESTEL sert à analyser l'environnement externe en détail."
  - type: qcm
    question: "Dans la matrice de McFarlan, une application vitale aujourd'hui mais sans avantage différenciant est…"
    choices: ["Stratégique", "Opérationnelle clé (« factory »)", "À fort potentiel", "De support"]
    answer: 1
    explanation: "Les quatre cases de McFarlan : stratégique, opérationnelle clé, à fort potentiel, support. L'opérationnel clé se gère avec un objectif de fiabilité et de coût, pas d'innovation."
  - type: qcm
    question: "Quelle est la dernière version du référentiel de gouvernance COBIT ?"
    choices: ["COBIT 5", "COBIT 2019", "COBIT 7, lancé par l'ISACA le 27 octobre 2026", "COBIT 2026"]
    answer: 2
    explanation: "L'ISACA a lancé COBIT 7 fin octobre 2026. COBIT 2019 reste consultable jusqu'à fin 2027 ; COBIT 5 est retiré."
  - type: qcm
    question: "Que signifie la priorisation « MoSCoW » ?"
    choices: ["Must, Should, Could, Won't", "Money, Scope, Cost, Workload", "Mission, Strategy, Control, Workflow", "Model, Solve, Check, Write"]
    answer: 0
    explanation: "Indispensable, important, souhaitable, pas cette fois. On l'utilise pour arbitrer un périmètre ou un portefeuille."
  - type: qcm
    question: "Qu'est-ce que la gestion de portefeuille de projets (PPM) apporte au schéma directeur ?"
    choices: ["Elle remplace la feuille de route", "Elle arbitre en continu les projets selon la valeur, le risque, la capacité et l'alignement", "Elle gère les incidents", "Elle rédige les spécifications"]
    answer: 1
    explanation: "Le PPM fait vivre le schéma directeur : il réévalue les priorités, lance ou arrête des projets et équilibre le portefeuille entre « faire tourner » et « transformer »."
  - type: qcm
    question: "Un indicateur comme « part du budget IT consacrée à la transformation » relève de…"
    choices: ["La performance technique", "Le pilotage stratégique du S.I", "La qualité du code", "La sécurité opérationnelle"]
    answer: 1
    explanation: "Le ratio run / build (maintenir ou transformer) est un indicateur classique de pilotage stratégique, suivi par la DSI et la direction générale."
  - type: ouverte
    question: "Ton entreprise d'alternance veut se développer à l'international. Donne deux implications pour son S.I et un projet à inscrire dans la feuille de route."
    answer: "Implications possibles : multi-langue, multi-devise et fuseaux horaires ; conformité locale (RGPD hors UE, fiscalité) ; disponibilité 24 h/24 ; intégration de filiales ou de partenaires ; latence et hébergement. Projet type : refonte de l'ERP ou de la plateforme e-commerce en multi-entités, ou montée en charge et hébergement multi-région, avec un jalon, un budget et un indicateur de succès."
  - type: ouverte
    question: "Pourquoi un schéma directeur échoue-t-il souvent, et comment l'éviter ?"
    answer: "Causes fréquentes : il est produit par la DSI seule, sans les métiers ; trop figé, il devient obsolète en un an ; il manque de sponsor à la direction ; il n'est relié ni au budget ni au portefeuille. Remèdes : co-construction avec les métiers, révision annuelle ou glissante, gouvernance claire (comité stratégique), indicateurs suivis et feuille de route découpée en lots courts."
---

## Objectifs du module

Après la première journée du 18 novembre (diagnostic et enjeux), celle-ci mène vers la **cible** et le **plan pour l'atteindre**. Objectifs probables :

- relier les objectifs de l'entreprise à des capacités S.I ;
- analyser l'existant et l'environnement (SWOT, PESTEL, cartographie) ;
- construire et prioriser un **portefeuille de projets** ;
- formaliser un **schéma directeur** et sa **feuille de route** ;
- définir la gouvernance et les indicateurs qui le feront vivre.

## Notions clés et vocabulaire

### La démarche type d'un schéma directeur

1. **Cadrage** : périmètre, sponsors, calendrier.
2. **Diagnostic** : besoins métiers, état du S.I (cartographie, dette technique, satisfaction), contraintes.
3. **Orientations** : principes directeurs (cloud d'abord, API d'abord, acheter plutôt que construire…).
4. **Scénarios cibles** : deux ou trois options chiffrées, avec leurs risques.
5. **Feuille de route** : projets ordonnés, jalons, budget, ressources.
6. **Gouvernance** : comités, indicateurs, révision périodique.

### Outils d'analyse

- **SWOT** et **PESTEL** : analyse interne et externe.
- **Chaîne de valeur de Porter** : situer le S.I par rapport aux activités principales et de soutien.
- **Matrice de McFarlan** : classer les applications selon leur impact actuel et futur.
- **Modèle SAM** de Henderson et Venkatraman : penser l'alignement.
- **Capability map** (carte des capacités) : ce que l'entreprise doit savoir faire, indépendamment de son organisation.

### Prioriser le portefeuille

Une grille de notation classique croise la valeur métier, l'alignement stratégique, la contrainte réglementaire, le risque, le coût et l'effort, et les dépendances. On visualise souvent le résultat en **matrice valeur / effort** (gains rapides, projets majeurs, à éviter, à combler).

## Cadres et référentiels

- **COBIT 7** (ISACA, lancé le 27 octobre 2026) : le nouveau référentiel de gouvernance des I&T. COBIT 2019 reste accessible jusqu'au 31 décembre 2027. Ses objectifs « Évaluer, diriger, surveiller » (EDM) portent sur l'alignement et la création de valeur.
- **ISO/IEC 38500** : principes de gouvernance de l'informatique pour les dirigeants.
- **TOGAF ADM** : les phases A (vision), E (opportunités et solutions) et F (plan de migration) correspondent à la feuille de route.
- **Val IT, Business case** : justifier la valeur d'un investissement.
- **SAFe** (portfolio) : pour les entreprises qui pilotent leur portefeuille en agile (Lean Portfolio Management).

## Exemples concrets en entreprise

- **Distributeur** : stratégie omnicanale. Le schéma directeur prévoit un référentiel produit unique (PIM), une plateforme e-commerce headless et la gestion unifiée du stock, en trois vagues sur trois ans.
- **Collectivité** : obligations réglementaires (accessibilité RGAA, dématérialisation) prioritaires sur les projets à ROI.
- **PME industrielle** : arbitrage entre un MES (pilotage de l'atelier) et la refonte du site vitrine. La matrice valeur / effort tranche en faveur du MES.

## Et pour toi, développeur en alternance

- Cherche si ton entreprise a un schéma directeur ou une feuille de route produit : situer ton projet dedans valorise ton dossier.
- Les principes directeurs (« API d'abord », « cloud d'abord ») expliquent beaucoup de choix techniques qu'on t'impose.
- En soutenance, savoir dire **pourquoi** ton projet existe (quel objectif stratégique il sert) fait la différence.
