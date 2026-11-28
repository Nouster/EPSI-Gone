---
title: "Piloter la performance du S.I : indicateurs, tableaux de bord et maturité"
week: "2026-11-16"
module: gouvernance-performance-si
moduleTitle: "Gouvernance et performance d'un S.I"
kind: cours
instructor: "L.R."
summary: "Deuxième séance du module : mesurer la performance du S.I. KPI bien construits, tableau de bord prospectif, coûts, modèles de maturité, et introduction à la gestion des niveaux de service avant la séance ITIL et SLA de janvier."
tags: [performance, KPI, tableau de bord, balanced scorecard, CMMI, SLA, ITIL]
askInClass:
  - "Combien d'indicateurs un tableau de bord DSI doit-il contenir au maximum pour rester utile ?"
  - "Comment éviter que les équipes optimisent l'indicateur au détriment du vrai objectif ?"
  - "Qu'est-ce qui change avec ITIL (Version 5) pour la mesure de la performance ?"
quiz:
  - type: qcm
    question: "Que signifie l'acronyme SMART pour un objectif ou un indicateur ?"
    choices: ["Simple, mesurable, ambitieux, rapide, technique", "Spécifique, mesurable, atteignable, réaliste (ou pertinent), temporellement défini", "Stratégique, maîtrisé, aligné, régulier, transparent", "Suivi, mesuré, analysé, revu, testé"]
    answer: 1
    explanation: "Un bon indicateur est précis, chiffré, réaliste et borné dans le temps."
  - type: qcm
    question: "Le tableau de bord prospectif (balanced scorecard) de Kaplan et Norton comporte quatre axes. Lesquels ?"
    choices: ["Coût, délai, qualité, risque", "Financier, clients, processus internes, apprentissage et croissance", "Plan, Do, Check, Act", "Stratégie, tactique, opération, support"]
    answer: 1
    explanation: "Adapté à l'IT, il devient souvent : contribution à l'entreprise, orientation utilisateurs, excellence opérationnelle, orientation future."
  - type: qcm
    question: "Quel est le niveau le plus élevé du modèle de maturité CMMI ?"
    choices: ["Défini", "Géré quantitativement", "En optimisation", "Initial"]
    answer: 2
    explanation: "Niveaux CMMI : 1 initial, 2 géré, 3 défini, 4 géré quantitativement, 5 en optimisation."
  - type: qcm
    question: "Un SLA est un accord…"
    choices: ["Entre deux équipes internes d'un même fournisseur", "Entre un fournisseur de service et son client, sur les niveaux de service attendus", "Entre un fournisseur et ses sous-traitants", "De confidentialité"]
    answer: 1
    explanation: "SLA : avec le client. OLA : entre équipes internes du fournisseur. Contrat de sous-traitance (UC) : avec les fournisseurs externes. Le sujet sera approfondi en janvier."
  - type: qcm
    question: "Une disponibilité de 99,9 % sur un mois de 30 jours autorise environ combien d'indisponibilité ?"
    choices: ["4 minutes", "43 minutes", "7 heures", "3 jours"]
    answer: 1
    explanation: "30 × 24 × 60 = 43 200 minutes ; 0,1 % donne 43,2 minutes. À 99,99 %, on tombe à environ 4 minutes."
  - type: qcm
    question: "La loi de Goodhart rappelle que…"
    choices: ["Les coûts doublent tous les deux ans", "Quand une mesure devient un objectif, elle cesse d'être une bonne mesure", "Tout projet est en retard", "Plus d'indicateurs donnent plus de contrôle"]
    answer: 1
    explanation: "Exemple : imposer un nombre de tickets clos pousse à clore sans résoudre. On combine des indicateurs complémentaires (volume, qualité, satisfaction)."
  - type: qcm
    question: "Lequel de ces indicateurs mesure l'expérience utilisateur plutôt que la performance technique ?"
    choices: ["Taux d'utilisation CPU", "Satisfaction après résolution d'un ticket (CSAT)", "Nombre de serveurs", "Latence réseau"]
    answer: 1
    explanation: "ITIL insiste sur la valeur perçue et l'expérience : un service peut afficher 100 % de disponibilité technique et être vécu comme mauvais."
  - type: qcm
    question: "Les indicateurs DORA mesurent la performance…"
    choices: ["Financière d'une DSI", "De livraison logicielle : fréquence de déploiement, délai de livraison des changements, taux d'échec des changements, délai de restauration", "Des fournisseurs cloud", "De la sécurité réseau"]
    answer: 1
    explanation: "Issus des travaux du programme DORA (DevOps Research and Assessment), ils relient pratiques DevOps et performance. Ne pas confondre avec le règlement européen DORA sur la résilience numérique du secteur financier."
  - type: ouverte
    question: "Construis un mini tableau de bord de cinq indicateurs pour l'équipe de développement de ton entreprise, avec une cible pour chacun."
    answer: "Exemples : fréquence de déploiement (au moins hebdomadaire) ; délai de livraison d'un changement (moins de 5 jours) ; taux d'échec des mises en production (moins de 15 %) ; délai de restauration après incident (moins d'une heure) ; bugs critiques ouverts (0 de plus de 7 jours) ; satisfaction des métiers (au moins 4/5). On attend un équilibre entre vitesse, qualité et valeur."
  - type: ouverte
    question: "Quelle différence fais-tu entre efficacité et efficience ? Illustre-la avec le S.I."
    answer: "Efficacité : atteindre l'objectif (le service fonctionne, le projet livre le périmètre). Efficience : l'atteindre avec le minimum de ressources (coût, temps, énergie). Une DSI peut être efficace mais pas efficiente, avec un service fiable mais surdimensionné et coûteux."
---

## Objectifs du module

Après la séance de septembre sur la **gouvernance**, celle-ci porte sur la **mesure** : comment savoir si le S.I fait bien ce qu'on attend de lui, et s'il progresse ?

- Construire des **indicateurs** pertinents et éviter les effets pervers.
- Concevoir un **tableau de bord** adapté à chaque public (direction, DSI, équipes).
- Évaluer une **maturité** de processus.
- Préparer la séance de janvier sur **ITIL et les SLA**.

## Notions clés et vocabulaire

- **KPI**, **KRI**, **KGI** (indicateur d'objectif atteint) ; indicateurs de **résultat** et de **pilotage** (avancés).
- **SMART**, **loi de Goodhart**.
- **Balanced scorecard** IT : contribution, utilisateurs, opérations, futur.
- **Efficacité** et **efficience**.
- **SLA, OLA, contrats de sous-traitance** ; disponibilité, MTTR, MTBF.
- **Indicateurs DORA** pour la livraison logicielle.
- **Modèles de maturité** : CMMI, modèle d'évaluation des capacités de COBIT, ISO/IEC 33000.

### Un bon tableau de bord

Peu d'indicateurs (cinq à dix par public), une tendance plutôt qu'une valeur isolée, une cible et un seuil d'alerte, une source et un responsable par indicateur, et un rythme de revue.

## Cadres et référentiels

- **ITIL (Version 5)** (PeopleCert, février 2026) : gestion des niveaux de service, mesure et reporting, amélioration continue. Elle sera approfondie en janvier.
- **COBIT 7** : domaine MEA (surveiller, évaluer, apprécier) et modèle d'évaluation.
- **CMMI** (ISACA) et **ISO/IEC 33000** pour la maturité.
- **ISO/IEC 20000-1** pour un système de gestion des services certifiable.

## Exemples concrets en entreprise

- Le tableau de bord mensuel d'une DSI : disponibilité des applications critiques, incidents majeurs, avancement du portefeuille, budget consommé, satisfaction des utilisateurs.
- Une équipe produit suit les indicateurs DORA : passer de déploiements mensuels à quotidiens a divisé par trois le taux d'échec des changements.

## Et pour toi, développeur en alternance

- Les indicateurs DORA sont mesurables dans ton équipe dès maintenant (CI/CD, outil de tickets) : bon sujet pour ton dossier.
- Quand on te fixe un objectif chiffré, demande-toi quel comportement il encourage.
