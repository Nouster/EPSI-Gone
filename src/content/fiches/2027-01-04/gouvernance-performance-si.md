---
title: "Performance du S.I avec ITIL : services, niveaux de service et SLA"
week: "2027-01-04"
module: gouvernance-performance-si
moduleTitle: "Gouvernance et performance d'un S.I"
kind: cours
instructor: "L.R."
summary: "Troisième séance du module, centrée sur ITIL et la gestion des niveaux de service : système de valeur, pratiques clés (incidents, problèmes, changements), construction d'un SLA mesurable avec OLA et contrats fournisseurs. Deux créneaux d'autonomie pour rédiger un SLA complet."
tags: [ITIL, ITIL Version 5, SLA, OLA, ITSM, gestion des incidents, disponibilité, XLA]
askInClass:
  - "Quelles différences concrètes entre ITIL 4 et ITIL (Version 5) faut-il retenir pour la certification et pour le terrain ?"
  - "Comment fixer une cible de disponibilité réaliste (99,5 % ou 99,9 %) sans surpromettre ?"
  - "Que se passe-t-il contractuellement quand un SLA n'est pas tenu : pénalités, crédits de service, plan d'amélioration ?"
  - "Les XLA (accords sur l'expérience) remplacent-ils les SLA, ou les complètent-ils ?"
  - "Quel livrable est attendu à l'issue des deux créneaux d'autonomie ?"
quiz:
  - type: qcm
    question: "Quelle est la différence entre un SLA et un OLA ?"
    choices: ["Le SLA est interne, l'OLA externe", "Le SLA lie le fournisseur de service à son client ; l'OLA lie deux équipes internes du fournisseur", "Ce sont deux synonymes", "L'OLA ne concerne que la sécurité"]
    answer: 1
    explanation: "L'OLA (Operational Level Agreement) engage par exemple l'équipe réseau envers le support. Les contrats avec les fournisseurs externes (underpinning contracts) complètent le dispositif."
  - type: qcm
    question: "Un service doit être disponible à 99,9 % sur un mois de 30 jours. Quelle indisponibilité maximale est tolérée ?"
    choices: ["Environ 4 minutes", "Environ 43 minutes", "Environ 7 heures", "Environ 1 jour"]
    answer: 1
    explanation: "30 × 24 × 60 = 43 200 minutes ; 0,1 % = 43,2 minutes. À 99,5 %, on passe à environ 3 h 36."
  - type: qcm
    question: "Dans ITIL, quel est l'objectif de la gestion des incidents ?"
    choices: ["Trouver la cause racine", "Rétablir le service normal le plus vite possible", "Planifier les changements", "Gérer les licences"]
    answer: 1
    explanation: "L'incident vise le rétablissement rapide, même par contournement. La recherche de cause racine relève de la gestion des problèmes."
  - type: qcm
    question: "Un même dysfonctionnement provoque des incidents chaque semaine. Quelle pratique doit s'en saisir ?"
    choices: ["Gestion des problèmes", "Gestion des demandes", "Gestion des actifs", "Gestion des fournisseurs"]
    answer: 0
    explanation: "La gestion des problèmes analyse la cause, documente une erreur connue et propose une solution définitive, souvent via un changement."
  - type: qcm
    question: "Que mesure le MTTR ?"
    choices: ["Le temps moyen entre deux pannes", "Le temps moyen de rétablissement après une panne", "Le délai de première réponse", "Le taux de résolution au premier contact"]
    answer: 1
    explanation: "MTTR = temps moyen de rétablissement. Le MTBF mesure le temps moyen entre deux défaillances. Disponibilité ≈ MTBF / (MTBF + MTTR)."
  - type: qcm
    question: "Qu'apporte principalement ITIL (Version 5), publiée par PeopleCert en 2026, par rapport à ITIL 4 ?"
    choices: ["Elle abandonne la chaîne de valeur", "Un cycle de vie unifié des produits et services numériques, l'expérience au centre et une approche intégrant l'IA", "Le retour aux cinq livres de la V3", "La suppression des principes directeurs"]
    answer: 1
    explanation: "La version 5 conserve le système de valeur, les principes directeurs et les quatre dimensions, et reste compatible avec ITIL 4. Elle unifie produit et service, met l'expérience au centre et ajoute la gouvernance de l'IA."
  - type: qcm
    question: "Lequel de ces engagements est le mieux formulé pour un SLA ?"
    choices: ["« Le support répondra rapidement »", "« Incidents P1 : prise en charge sous 15 min, rétablissement sous 4 h ouvrées, 95 % des cas sur le mois »", "« Le service sera toujours disponible »", "« Nous ferons de notre mieux »"]
    answer: 1
    explanation: "Un bon engagement est mesurable : priorité, métrique, cible, période, et pourcentage de respect. Il s'accompagne d'une méthode de mesure et d'une source de données."
  - type: qcm
    question: "Comment détermine-t-on habituellement la priorité d'un incident ?"
    choices: ["Selon l'ordre d'arrivée", "Par la combinaison impact × urgence", "Selon le poste de la personne qui appelle", "Au hasard"]
    answer: 1
    explanation: "Une matrice impact × urgence donne la priorité (P1 à P4), qui fixe ensuite les délais du SLA."
  - type: ouverte
    question: "Rédige les grandes rubriques d'un SLA pour l'application de gestion des notes d'une école."
    answer: "Parties et durée ; description du service et périmètre (inclus, exclus) ; plages de service (heures ouvrées, périodes critiques comme les jurys) ; disponibilité cible et fenêtres de maintenance ; matrice de priorités et délais de prise en charge et de rétablissement ; performance (temps de réponse) ; sauvegarde, RPO (perte de données maximale) et RTO (durée maximale d'interruption) ; support et canaux ; reporting et revues mensuelles ; responsabilités du client ; pénalités ou crédits ; modalités de révision."
  - type: ouverte
    question: "Pourquoi un SLA « vert » peut-il coexister avec des utilisateurs mécontents ? Que proposer ?"
    answer: "C'est l'« effet pastèque » : vert à l'extérieur, rouge à l'intérieur. Les indicateurs mesurent ce qui est facile (serveur joignable) et non ce que vit l'utilisateur (lenteur, parcours bloquant, tickets fermés sans résolution). Propositions : mesures de bout en bout côté utilisateur, enquêtes de satisfaction, XLA (accords sur le niveau d'expérience), revue qualitative des tickets."
---

## Objectifs du module

Après la **gouvernance** (septembre) et la **mesure de la performance** (novembre), cette séance outille la qualité de service au quotidien. Tu vas apprendre à :

- situer ITIL dans la gestion des services informatiques (ITSM) ;
- distinguer les pratiques clés : incidents, problèmes, demandes, changements, niveaux de service ;
- construire un **SLA** mesurable, appuyé sur des OLA et des contrats fournisseurs ;
- relier ces engagements au tableau de bord vu en novembre.

## Notions clés et vocabulaire

### Le socle ITIL

- **Système de valeur des services** et **chaîne de valeur** : planifier, améliorer, engager, concevoir et faire évoluer, obtenir/construire, livrer et soutenir.
- **Sept principes directeurs** : se focaliser sur la valeur, commencer là où vous êtes, progresser par itérations avec feedback, collaborer et promouvoir la visibilité, penser et travailler de façon holistique, opter pour la simplicité et la praticité, optimiser et automatiser.
- **Quatre dimensions** : organisations et personnes, information et technologie, partenaires et fournisseurs, flux de valeur et processus.

### Les pratiques à connaître par cœur

| Pratique | Question à laquelle elle répond | Indicateur type |
| --- | --- | --- |
| Gestion des incidents | Comment rétablir vite ? | MTTR, respect des délais par priorité |
| Gestion des problèmes | Pourquoi cela se reproduit-il ? | Nombre d'erreurs connues résolues |
| Gestion des demandes de service | Comment traiter les demandes standard ? | Délai moyen de traitement |
| Habilitation des changements | Comment changer sans casser ? | Taux d'échec des changements |
| Gestion des niveaux de service | Que promet-on, et le tient-on ? | Taux de respect du SLA |
| Centre de services | Qui est le point de contact unique ? | Résolution au premier contact |

### Vocabulaire des engagements

- **SLA**, **OLA**, **contrat de sous-traitance** (underpinning contract), **catalogue de services**.
- **Disponibilité**, **MTBF**, **MTTR**, **RPO** et **RTO**.
- **Matrice impact × urgence**, **escalade fonctionnelle et hiérarchique**.
- **XLA** : engagements sur l'expérience vécue, en complément des SLA.

## Cadres et référentiels

- **ITIL (Version 5)** (PeopleCert, 2026) : continuité avec ITIL 4, cycle de vie unifié produit/service, expérience numérique au centre, gouvernance de l'IA, extension à la gestion des services d'entreprise (RH, finances). Nouvelles filières de certification (Practice Manager, Managing Professional, Strategic Leader).
- **ISO/IEC 20000-1** : exigences d'un système de management des services, certifiable.
- **COBIT 7** : objectifs DSS (délivrer, servir et soutenir) et APO09 (gestion des accords de service).
- **SRE** (Site Reliability Engineering) : SLI, SLO et budget d'erreur, l'équivalent côté ingénierie du SLA. Il sera approfondi en juillet.

## Exemples concrets en entreprise

- Un infogéreur s'engage sur 99,8 % de disponibilité ; chaque point en dessous déclenche un crédit de service sur la facture mensuelle.
- Le support d'un éditeur SaaS classe les tickets P1 à P4 et publie chaque mois un rapport de respect des délais au client.
- Une DSI découvre l'effet pastèque : SLA vert à 98 %, mais une enquête révèle des lenteurs quotidiennes. Elle ajoute une mesure synthétique des parcours utilisateurs.

## Et pour toi, développeur en alternance

- Les SLO de ton application (temps de réponse, taux d'erreur) se mesurent avec ton outil d'observabilité : c'est le pont entre ITIL et le DevOps.
- Comprendre la gestion des changements t'aide à préparer une mise en production : analyse d'impact, plan de retour arrière, fenêtre de maintenance.
- Lors d'un incident, documente ce que tu fais : cela nourrit la gestion des problèmes et les post-mortems.

## Séances en autonomie (jeudi et vendredi, 17 h-19 h)

Points à préparer et checklist d'avancement :

- [ ] Choisir un service réel ou fictif (ton application en entreprise, par exemple) et définir son périmètre.
- [ ] Construire la matrice de priorités impact × urgence et les délais associés.
- [ ] Fixer la disponibilité cible, les plages de service et les fenêtres de maintenance ; calculer l'indisponibilité tolérée.
- [ ] Définir RPO et RTO et les justifier par le besoin métier.
- [ ] Identifier au moins un OLA interne et un contrat fournisseur qui soutiennent le SLA.
- [ ] Proposer cinq à huit indicateurs avec source, fréquence et responsable.
- [ ] Ajouter au moins un indicateur d'expérience utilisateur (type XLA).
- [ ] Relire : chaque engagement est-il mesurable et vérifiable ?
