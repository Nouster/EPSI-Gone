---
title: "Rédiger un cahier des charges fonctionnel et technique"
week: "2026-11-16"
module: cahier-des-charges
moduleTitle: "Cahiers des charges techniques et fonctionnels"
kind: cours
instructor: "C.C."
summary: "Atelier de deux jours : structurer un cahier des charges fonctionnel (le besoin) et technique (les contraintes et la solution attendue), avec l'analyse fonctionnelle, les critères de recette et le cadre d'un appel d'offres."
tags: [cahier des charges, CDCF, analyse fonctionnelle, bête à cornes, pieuvre, appel d'offres, recette]
askInClass:
  - "Faut-il imposer une technologie dans un cahier des charges ou laisser le prestataire proposer ?"
  - "Comment rédiger un cahier des charges compatible avec un développement agile au forfait ?"
  - "Quel niveau de détail pour les exigences non fonctionnelles dans un appel d'offres ?"
quiz:
  - type: qcm
    question: "Le cahier des charges fonctionnel (CDCF) exprime…"
    choices: ["La solution technique retenue", "Le besoin en termes de fonctions de service, sans imposer de solution", "Le planning du prestataire", "Le budget détaillé"]
    answer: 1
    explanation: "Le CDCF décrit ce que le produit doit faire et à quelles conditions, pas comment. Il est encadré par la norme NF EN 16271."
  - type: qcm
    question: "Quelles sont les trois questions de la « bête à cornes » ?"
    choices: ["Qui, quoi, quand ?", "À qui le produit rend-il service ? Sur quoi agit-il ? Dans quel but ?", "Combien, où, comment ?", "Pourquoi, pour qui, par qui ?"]
    answer: 1
    explanation: "Cet outil de la méthode APTE formalise le besoin fondamental en une phrase : le produit rend service à… en agissant sur… pour…"
  - type: qcm
    question: "Dans le diagramme « pieuvre », une fonction principale…"
    choices: ["Relie le produit à un seul élément du milieu extérieur", "Met en relation deux éléments du milieu extérieur à travers le produit", "Décrit une contrainte de coût", "Est toujours technique"]
    answer: 1
    explanation: "Fonction principale : le produit relie deux éléments extérieurs. Fonction contrainte : adaptation du produit à un seul élément (norme, environnement…)."
  - type: qcm
    question: "Que caractérise un critère d'appréciation dans un CDCF ?"
    choices: ["Le prix du produit", "La façon de mesurer qu'une fonction est remplie, avec son niveau et sa flexibilité", "Le nom du fournisseur", "Le délai de livraison"]
    answer: 1
    explanation: "Chaque fonction a des critères, un niveau attendu et une flexibilité (classes F0 à F3, de « impératif » à « très négociable »)."
  - type: qcm
    question: "Qu'est-ce qu'une RFP ?"
    choices: ["Un rapport de fin de projet", "Une demande formelle de proposition envoyée à des fournisseurs (appel d'offres)", "Un plan de reprise d'activité", "Un registre des fonctionnalités produit"]
    answer: 1
    explanation: "RFI (demande d'information), RFQ (demande de prix), RFP (demande de proposition complète). Le cahier des charges est au cœur de la RFP."
  - type: qcm
    question: "Pourquoi intégrer les critères de recette dans le cahier des charges ?"
    choices: ["Pour allonger le document", "Pour que client et prestataire s'accordent dès le départ sur ce qui vaut livraison conforme", "Parce que la loi l'impose", "Pour éviter les tests"]
    answer: 1
    explanation: "Sans critères de recette, la livraison devient une négociation. Avec eux, la conformité se vérifie objectivement."
  - type: qcm
    question: "Dans un marché au forfait, qui porte le risque de dépassement de charge ?"
    choices: ["Le client", "Le prestataire", "Personne", "L'utilisateur final"]
    answer: 1
    explanation: "Au forfait, le prix est fixé pour un périmètre défini : le prestataire porte le risque, d'où l'importance d'un cahier des charges précis. En régie, le client paie le temps passé."
  - type: qcm
    question: "Que contient typiquement un cahier des charges technique ?"
    choices: ["Uniquement l'expression du besoin", "L'architecture existante, les contraintes techniques, d'intégration, de sécurité, d'hébergement et de performance", "Le contrat de travail de l'équipe", "La stratégie marketing"]
    answer: 1
    explanation: "Il cadre l'environnement et les contraintes techniques que la solution devra respecter : interfaces, normes, exploitation, sécurité, réversibilité."
  - type: ouverte
    question: "Fais la bête à cornes d'une application de réservation de salles de réunion."
    answer: "À qui rend-elle service ? Aux salariés (et aux services généraux). Sur quoi agit-elle ? Sur l'occupation des salles et les plannings. Dans quel but ? Permettre de trouver et réserver une salle disponible et adaptée rapidement, en évitant les conflits de réservation."
  - type: ouverte
    question: "Liste les grandes parties d'un cahier des charges pour une refonte de site e-commerce."
    answer: "Contexte et objectifs ; périmètre (inclus et exclu) ; utilisateurs et parcours ; besoins fonctionnels priorisés ; exigences non fonctionnelles (performance, sécurité, accessibilité RGAA, SEO, RGPD) ; existant et contraintes techniques (SI, ERP, paiement, hébergement) ; reprise de données ; livrables ; planning et jalons ; modalités de recette ; maintenance, garantie et réversibilité ; critères de choix du prestataire et format de réponse."
---

## Objectifs du module

- Comprendre la place du cahier des charges dans un projet et dans une relation client–fournisseur.
- Rédiger un **CDCF** à partir d'une **analyse fonctionnelle** (méthode APTE).
- Rédiger un **cahier des charges technique** : contraintes, intégration, exploitation.
- Définir des **critères de recette** et préparer une consultation (appel d'offres).

## Notions clés et vocabulaire

### Fonctionnel et technique

| Aspect | Cahier des charges fonctionnel | Cahier des charges technique |
| --- | --- | --- |
| Question | Quoi ? Pourquoi ? | Avec quelles contraintes ? Comment ? |
| Auteur | Maîtrise d'ouvrage (MOA), métier | Maîtrise d'œuvre (MOE) ou DSI |
| Contenu | Fonctions de service, critères, niveaux | Architecture, interfaces, normes, hébergement |

### Analyse fonctionnelle (APTE)

- **Bête à cornes** : le besoin fondamental.
- **Diagramme pieuvre** : fonctions principales (FP) et fonctions contraintes (FC).
- **Caractérisation** : critère, niveau et flexibilité (F0 impératif, jusqu'à F3 très négociable).
- **FAST** : décomposer les fonctions en solutions techniques (côté conception).

### Contractualiser

- **MOA / MOE**, **forfait / régie**, **RFI / RFQ / RFP**.
- **Recette** : VABF (vérification d'aptitude au bon fonctionnement), puis VSR (vérification de service régulier), puis réception.
- **Réversibilité** : comment récupérer ses données et changer de prestataire.

## Cadres et référentiels

- **NF EN 16271** : expression fonctionnelle du besoin et CDCF (elle a remplacé la NF X50-151).
- **ISO/IEC/IEEE 29148** : spécifications d'exigences.
- **RGAA** (accessibilité), **RGPD**, **RGS** pour le secteur public.
- En agile : un **cahier des charges allégé** (vision, objectifs, backlog initial priorisé, exigences non fonctionnelles) associé à un contrat agile ou à un forfait par itérations.

## Exemples concrets en entreprise

- Une mairie publie un appel d'offres pour son portail citoyen : le CDCF impose le RGAA et la réversibilité des données.
- Une PME choisit son ERP sur la base d'une grille de notation des réponses, construite à partir des exigences priorisées.

## Et pour toi, développeur en alternance

- Tu es souvent côté MOE : savoir lire un cahier des charges et y repérer ambiguïtés et oublis est une compétence très appréciée.
- Les critères de recette deviennent des tests d'acceptation. Propose de les automatiser.
- Pour ta MSPR, un cahier des charges propre sera un livrable fort.
