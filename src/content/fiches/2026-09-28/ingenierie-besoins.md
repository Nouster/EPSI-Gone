---
title: "Ingénierie des besoins : recueillir, formaliser et valider les exigences"
week: "2026-09-28"
module: ingenierie-besoins
moduleTitle: "Ingénierie des besoins"
kind: cours
instructor: "J.E."
summary: "Deux journées pour passer d'une demande floue à des exigences testables : techniques de recueil, exigences fonctionnelles et non fonctionnelles, user stories, priorisation et critères d'acceptation."
tags: [exigences, user stories, INVEST, MoSCoW, ISO 25010, Kano, BABOK]
askInClass:
  - "Comment gérer un métier qui change d'avis en cours de projet sans tout remettre en cause ?"
  - "Jusqu'où détailler une exigence non fonctionnelle, comme la performance ou la sécurité, pour qu'elle soit testable ?"
  - "User stories ou cahier des charges classique : comment choisir selon le contexte ?"
quiz:
  - type: qcm
    question: "« Le temps de réponse de la recherche doit être inférieur à 2 secondes pour 95 % des requêtes. » C'est une exigence…"
    choices: ["Fonctionnelle", "Non fonctionnelle (performance)", "Métier", "De transition"]
    answer: 1
    explanation: "Elle ne décrit pas ce que fait le système, mais comment il doit le faire : c'est une exigence de qualité, ici la performance."
  - type: qcm
    question: "Que signifie le « T » d'INVEST pour une user story ?"
    choices: ["Technique", "Testable", "Terminée", "Transverse"]
    answer: 1
    explanation: "INVEST : Indépendante, Négociable, Valeur, Estimable, Small (petite), Testable."
  - type: qcm
    question: "Quel est le format classique d'une user story ?"
    choices: ["Si… alors… sinon…", "En tant que [rôle], je veux [action] afin de [bénéfice]", "Étant donné… quand… alors…", "Le système doit…"]
    answer: 1
    explanation: "« Étant donné / quand / alors » (Gherkin) sert aux critères d'acceptation. « Le système doit… » est le style d'une exigence classique."
  - type: qcm
    question: "Quelle technique de recueil est la plus adaptée pour comprendre un travail que les utilisateurs ont du mal à décrire ?"
    choices: ["Le questionnaire en ligne", "L'observation sur le terrain", "La lecture des contrats", "Le benchmark"]
    answer: 1
    explanation: "Beaucoup de savoir-faire sont implicites. L'observation (ou le « shadowing ») révèle les contournements et les étapes que personne ne pense à mentionner."
  - type: qcm
    question: "Dans le modèle de Kano, une caractéristique dont l'absence crée une forte insatisfaction mais dont la présence passe inaperçue est…"
    choices: ["Un attracteur (« wow »)", "Une exigence de base (« must-be »)", "Une exigence proportionnelle", "Une caractéristique indifférente"]
    answer: 1
    explanation: "Exemple : la sauvegarde automatique. Personne ne la remarque, tout le monde la réclame si elle manque."
  - type: qcm
    question: "Combien de caractéristiques de qualité du produit compte la norme ISO/IEC 25010 dans sa version 2023 ?"
    choices: ["6", "8", "9", "12"]
    answer: 2
    explanation: "La révision de 2023 en compte neuf, dont la sûreté (safety) ajoutée, l'utilisabilité devenue « capacité d'interaction » et la portabilité devenue « flexibilité »."
  - type: qcm
    question: "La traçabilité des exigences permet surtout…"
    choices: ["De réduire le nombre d'exigences", "De relier chaque exigence à son origine, à sa conception et à ses tests", "De chiffrer le projet", "D'éviter les réunions"]
    answer: 1
    explanation: "Une matrice de traçabilité sert à l'analyse d'impact quand une exigence change, et à prouver que tout est testé."
  - type: qcm
    question: "Qu'est-ce que le BABOK ?"
    choices: ["Un outil de gestion de tickets", "Le référentiel de l'analyse métier publié par l'IIBA", "Une norme ISO de test", "Une méthode agile"]
    answer: 1
    explanation: "Le Business Analysis Body of Knowledge (IIBA) décrit les pratiques de l'analyste métier. Côté ingénierie des exigences, il existe aussi la certification CPRE de l'IREB."
  - type: ouverte
    question: "Réécris cette exigence floue pour la rendre testable : « L'application doit être facile à utiliser. »"
    answer: "Exemple : « Un nouvel utilisateur, sans formation, crée et envoie sa première facture en moins de 3 minutes dans 90 % des cas, mesuré lors d'un test utilisateur sur 10 personnes. » On attend un critère mesurable, une population et une méthode de vérification."
  - type: ouverte
    question: "Écris une user story et deux critères d'acceptation au format Gherkin pour la réinitialisation d'un mot de passe."
    answer: "En tant qu'utilisateur ayant oublié mon mot de passe, je veux recevoir un lien de réinitialisation afin de retrouver l'accès à mon compte. Critère 1 : étant donné un e-mail enregistré, quand je demande une réinitialisation, alors je reçois un lien valable 30 minutes. Critère 2 : étant donné un lien expiré, quand je l'ouvre, alors un message m'invite à refaire une demande. Bonus : même message affiché pour un e-mail inconnu, pour ne pas révéler l'existence d'un compte."
---

## Objectifs du module

- Comprendre le cycle de l'ingénierie des exigences : **découvrir, analyser, spécifier, valider, gérer**.
- Choisir une **technique de recueil** adaptée au contexte.
- Rédiger des exigences **claires, testables et priorisées**.
- Faire le lien avec la qualité logicielle (ISO 25010) et les tests.

## Notions clés et vocabulaire

### Types d'exigences

- **Métier** : l'objectif de l'organisation (« réduire de 30 % le délai de traitement des sinistres »).
- **Utilisateur** : ce que les utilisateurs doivent pouvoir faire.
- **Fonctionnelles** : ce que fait le système.
- **Non fonctionnelles** : qualités et contraintes (performance, sécurité, disponibilité, accessibilité, conformité).
- **De transition** : migration de données, formation, reprise de l'existant.

### Techniques de recueil

Entretiens, ateliers collaboratifs, observation, questionnaires, analyse documentaire, prototypage et maquettes, **Event Storming**, **story mapping**. Chaque technique a ses limites : on les combine.

### Une bonne exigence

Elle est **atomique** (une seule chose), **non ambiguë**, **vérifiable**, **nécessaire**, **réalisable**, **traçable**. Mots à bannir : « rapide », « simple », « convivial », « etc. ».

### Prioriser

**MoSCoW**, **Kano**, valeur / effort, **WSJF** (SAFe), vote à points en atelier.

### Valider

Revue par les parties prenantes, prototype testé, **critères d'acceptation** (Gherkin : *Given / When / Then*), **Definition of Ready** avant développement.

## Cadres et référentiels

- **ISO/IEC/IEEE 29148** : processus et contenu des spécifications d'exigences.
- **ISO/IEC 25010:2023** : neuf caractéristiques de qualité du produit (adéquation fonctionnelle, efficacité de performance, compatibilité, capacité d'interaction, fiabilité, sécurité, maintenabilité, flexibilité, sûreté).
- **BABOK** (IIBA) et **IREB CPRE** : corpus de l'analyse métier et de l'ingénierie des exigences.
- **Scrum, user stories, story mapping** (Jeff Patton) en contexte agile.

## Exemples concrets en entreprise

- Une application de notes de frais : l'observation révèle que les commerciaux photographient les tickets en voiture. D'où l'exigence d'un mode hors ligne.
- Un projet échoue en recette parce que « rapide » n'avait jamais été chiffré : le client attendait moins d'une seconde, l'équipe visait cinq.

## Et pour toi, développeur en alternance

- Avant de coder un ticket, vérifie qu'il a des critères d'acceptation. Sinon, pose les questions : c'est de l'ingénierie des besoins.
- Les critères Gherkin se transforment directement en tests automatisés (Cucumber, Playwright, tests d'intégration).
- Une exigence non fonctionnelle oubliée (performance, accessibilité) coûte bien plus cher à corriger en fin de projet qu'au départ.
