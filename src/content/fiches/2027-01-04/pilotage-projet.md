---
title: "Piloter un projet en cycle classique : cadrer, planifier, suivre, clôturer"
week: "2027-01-04"
module: pilotage-projet
moduleTitle: "Pilotage d'un projet (approche classique)"
kind: cours
instructor: "C.C."
summary: "Deux journées sur la gestion de projet prédictive : cycle en V et en cascade, organigramme des tâches (WBS), planning et chemin critique, budget, risques, comitologie et suivi par la valeur acquise. Le module Méthodes agiles suivra fin janvier."
tags: [gestion de projet, cycle en V, WBS, PERT, Gantt, chemin critique, valeur acquise, PMBOK, PRINCE2]
askInClass:
  - "Dans quels contextes l'approche classique reste-t-elle préférable à l'agilité aujourd'hui (marché public, forfait, réglementaire) ?"
  - "Comment estimer la charge d'un lot de développement quand on manque d'historique : analogie, trois points, points de fonction ?"
  - "Quels indicateurs un chef de projet présente-t-il vraiment en comité de pilotage, et à quelle fréquence ?"
  - "Comment gérer une demande de changement en cours de projet au forfait sans dégrader la relation client ?"
  - "Le PMBOK 8 et PRINCE2 7 sont-ils utilisés en France, ou les entreprises ont-elles leur propre méthode maison ?"
quiz:
  - type: qcm
    question: "Que représente le « triangle d'or » (ou triple contrainte) d'un projet ?"
    choices: ["Coût, délai, qualité/périmètre", "Client, fournisseur, sous-traitant", "Analyse, conception, recette", "Risque, opportunité, enjeu"]
    answer: 0
    explanation: "Coût, délai et périmètre (avec la qualité) sont liés : modifier l'un oblige à ajuster au moins un des deux autres."
  - type: qcm
    question: "Qu'est-ce que le WBS (Work Breakdown Structure) ?"
    choices: ["Le planning daté du projet", "La décomposition hiérarchique du travail en livrables et lots de travaux", "La liste des risques", "La matrice des responsabilités"]
    answer: 1
    explanation: "Le WBS, ou organigramme des tâches, découpe le périmètre jusqu'aux lots de travaux estimables. Le planning et le RACI s'appuient ensuite dessus."
  - type: qcm
    question: "Le chemin critique d'un réseau PERT est…"
    choices: ["Le chemin comportant le plus de tâches", "Le chemin le plus risqué", "La suite de tâches à marge totale nulle, qui fixe la durée minimale du projet", "Le chemin le moins coûteux"]
    answer: 2
    explanation: "Toute tâche du chemin critique qui prend du retard retarde la fin du projet. C'est là que se concentre la vigilance du chef de projet."
  - type: qcm
    question: "Dans le cycle en V, à quelle phase de conception répondent les tests de recette (validation) ?"
    choices: ["Conception détaillée", "Codage", "Expression du besoin / spécifications", "Conception générale"]
    answer: 2
    explanation: "Chaque branche descendante a son pendant : tests unitaires ↔ conception détaillée, tests d'intégration ↔ conception générale, recette ↔ besoin et spécifications."
  - type: qcm
    question: "Estimation trois points (PERT) : optimiste 4 j, probable 6 j, pessimiste 14 j. Quelle est la durée estimée ?"
    choices: ["6 jours", "7 jours", "8 jours", "8,5 jours"]
    answer: 1
    explanation: "(O + 4M + P) / 6 = (4 + 24 + 14) / 6 = 7 jours. La pondération tire l'estimation vers le probable tout en tenant compte du pessimiste."
  - type: qcm
    question: "En valeur acquise, un SPI (Schedule Performance Index) de 0,8 signifie…"
    choices: ["Le projet est en avance de 20 %", "Le projet a produit 80 % de ce qui était prévu à date : il est en retard", "Le budget est dépassé de 20 %", "80 % du budget a été consommé"]
    answer: 1
    explanation: "SPI = EV / PV. Inférieur à 1 : retard. Pour les coûts, on regarde le CPI = EV / AC."
  - type: qcm
    question: "Quelle instance prend les décisions d'arbitrage majeures (budget, périmètre, go/no go) ?"
    choices: ["Le comité de projet hebdomadaire", "Le comité de pilotage (COPIL)", "La daily", "La revue de code"]
    answer: 1
    explanation: "Le COPIL réunit le sponsor et la maîtrise d'ouvrage : il arbitre. Le comité de projet (COPROJ) suit l'opérationnel."
  - type: qcm
    question: "Parmi ces réponses à un risque négatif, laquelle correspond à un « transfert » ?"
    choices: ["Abandonner la fonctionnalité risquée", "Souscrire une assurance ou confier le lot à un prestataire au forfait", "Ajouter des tests pour réduire la probabilité", "Accepter et prévoir une réserve"]
    answer: 1
    explanation: "Les quatre réponses classiques : éviter, transférer, réduire (atténuer), accepter. Le transfert déplace l'impact vers un tiers."
  - type: ouverte
    question: "Ton projet a un CPI de 1,1 et un SPI de 0,85 au troisième mois. Interprète ces chiffres et propose deux actions."
    answer: "CPI > 1 : le travail réalisé coûte moins que prévu. SPI < 1 : on a produit moins que prévu à date, donc on est en retard. Typiquement, l'équipe est sous-staffée ou attend des dépendances. Actions : renforcer l'équipe sur le chemin critique (on a de la marge budgétaire), paralléliser des tâches (fast-tracking), lever les blocages externes, ou renégocier le périmètre du jalon avec le COPIL."
  - type: ouverte
    question: "Cite les livrables de cadrage indispensables avant de lancer la réalisation d'un projet classique."
    answer: "Note de cadrage ou charte projet (objectifs, périmètre, hors périmètre, sponsor, budget, jalons), expression des besoins et cahier des charges, WBS, planning de référence (baseline), budget, organisation et RACI, registre des risques, plan de communication et comitologie, critères d'acceptation ou de recette."
---

## Objectifs du module

Ce module pose les bases du pilotage **prédictif**, celui où l'on planifie l'essentiel en amont puis on suit les écarts. Il prépare le module Méthodes agiles de fin janvier : comprendre le classique aide à savoir quand et pourquoi s'en écarter. Tu vas apprendre à :

- cadrer un projet : objectifs, périmètre, parties prenantes, contraintes ;
- découper le travail (WBS), estimer, planifier (PERT, Gantt) et identifier le chemin critique ;
- construire un budget et suivre l'avancement par la **valeur acquise** ;
- gérer les risques, les changements et la comitologie ;
- clôturer proprement : recette, bilan, retour d'expérience.

## Notions clés et vocabulaire

### Les cycles de vie prédictifs

| Cycle | Principe | Quand l'utiliser |
| --- | --- | --- |
| Cascade | Phases successives, chacune validée avant la suivante | Besoin stable et bien connu |
| Cycle en V | Cascade avec, pour chaque phase de conception, une phase de test associée | Systèmes critiques, réglementés |
| Incrémental | Livraison par lots successifs planifiés | Gros périmètre à étaler |

### Le vocabulaire du chef de projet

- **MOA / MOE** (maîtrise d'ouvrage, maîtrise d'œuvre) : celui qui exprime le besoin et paie, celui qui réalise.
- **Charte projet** ou note de cadrage : le contrat interne de départ.
- **WBS** (organigramme des tâches), **OBS** (organigramme de l'organisation), **RACI** (Responsable, Approbateur, Consulté, Informé).
- **Jalon** : événement clé sans durée (fin de recette, mise en production).
- **Baseline** : référence figée du planning et du budget, base de mesure des écarts.
- **Marge totale / libre**, **chemin critique**, **fast-tracking** (paralléliser), **crashing** (ajouter des ressources).
- **Valeur acquise** : PV (valeur planifiée), EV (valeur acquise), AC (coût réel) ; SV = EV − PV, CV = EV − AC, SPI, CPI, EAC (estimation à terme).
- **Registre des risques** : probabilité × impact, propriétaire, réponse, date de revue.
- **Gestion des changements** : demande, analyse d'impact, décision en comité, mise à jour de la baseline.

### La comitologie type

- **COPIL** (mensuel) : sponsor, direction métier, DSI. Arbitre et décide.
- **COPROJ** (hebdomadaire) : chef de projet, responsables de lots. Suit et anticipe.
- **Météo projet** : un statut synthétique par axe (délai, coût, périmètre, risques), toujours accompagné d'un commentaire écrit et pas seulement d'une couleur.

## Cadres et référentiels

- **PMBOK Guide, 8ᵉ édition** (PMI, fin 2025) : six principes (vision holistique, valeur, qualité intégrée, leadership responsable, durabilité, équipes autonomes) et sept domaines de performance (gouvernance, périmètre, planning, finances, parties prenantes, ressources, risques). Cette édition remet en avant des processus concrets, avec des éclairages sur l'IA, les PMO et les achats.
- **PRINCE2 7ᵉ édition** (PeopleCert) : sept principes, sept pratiques, sept processus ; très présent dans le secteur public britannique et les grands groupes.
- **ISO 21502:2020** : lignes directrices pour le management de projet.
- **IPMA ICB4** : référentiel de compétences du chef de projet.
- En France, beaucoup de DSI ont une **méthode maison** inspirée de ces référentiels, avec des jalons de passage (« gates ») imposés.

## Exemples concrets en entreprise

- **Migration d'un ERP** au forfait : cycle en V, recette utilisateur de six semaines, bascule un week-end avec plan de retour arrière. Le chemin critique passe par la reprise des données.
- **Marché public** : le cahier des clauses techniques fixe le périmètre ; tout changement passe par un avenant. L'approche prédictive s'impose presque naturellement.
- **Projet hybride** : planning global en jalons (classique) côté direction, réalisation en sprints côté équipe. C'est aujourd'hui le cas le plus fréquent.

## Et pour toi, développeur en alternance

- Tes estimations alimentent le planning : donne une fourchette (trois points) plutôt qu'un chiffre unique, et signale tôt un risque de dérapage.
- Repère le WBS et le chemin critique de ton projet en entreprise : savoir où se situe ta tâche t'aide à prioriser.
- Lire un compte rendu de COPIL t'apprend ce qui compte pour le sponsor. Demande à y assister une fois : c'est précieux pour le dossier professionnel.
- Pour le projet Open Innovation, un mini-planning avec jalons et un registre de risques suffisent et font très bonne impression en soutenance.
