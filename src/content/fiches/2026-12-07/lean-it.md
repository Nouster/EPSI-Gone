---
title: "Lean IT : éliminer le gaspillage dans les services informatiques"
week: "2026-12-07"
module: lean-it
moduleTitle: "Amélioration continue – Lean IT"
kind: cours
instructor: "D.P."
summary: "Deux jours d'atelier pour appliquer le Lean à l'IT : valeur client, chasse aux gaspillages, flux tiré, Kaizen et indicateurs de flux. Prépare-toi à cartographier un processus réel et à proposer des améliorations chiffrées."
tags: [Lean, Kaizen, VSM, Kanban, PDCA, DMAIC, flux]
askInClass:
  - "Comment mesurer le gaspillage d'un processus purement numérique, comme une revue de code ou une mise en production, où rien ne s'empile physiquement ?"
  - "Quand une équipe pratique déjà Scrum, que lui apporte le Lean en plus, et où les deux approches se contredisent-elles ?"
  - "Comment faire durer un chantier Kaizen une fois l'atelier terminé, sans que les anciennes habitudes reviennent ?"
  - "Quels indicateurs de flux privilégier pour un service support : lead time, temps de cycle, taux d'effort ou débit ?"
quiz:
  - type: qcm
    question: "Dans le Lean, qui définit la valeur ?"
    choices: ["Le management", "Le client", "L'équipe de production", "Le service qualité"]
    answer: 1
    explanation: "Le premier principe du Lean (Womack et Jones) : la valeur se définit du point de vue du client final. Tout ce qu'il ne paierait pas est potentiellement du gaspillage."
  - type: qcm
    question: "Que signifie « Muda » ?"
    choices: ["La surcharge des personnes ou des systèmes", "L'irrégularité du flux", "Le gaspillage, c'est-à-dire une activité sans valeur ajoutée", "L'amélioration continue"]
    answer: 2
    explanation: "Les 3M du Lean : Muda (gaspillage), Mura (irrégularité), Muri (surcharge). L'amélioration continue, c'est Kaizen."
  - type: qcm
    question: "Un ticket attend trois jours dans la file « à valider » avant d'être traité. Quel gaspillage est-ce ?"
    choices: ["La surproduction", "L'attente", "Le transport", "Le sur-traitement"]
    answer: 1
    explanation: "Un travail bloqué entre deux étapes, c'est de l'attente. En IT, c'est souvent le gaspillage le plus coûteux, et il est invisible sans un tableau de flux."
  - type: qcm
    question: "Développer une fonctionnalité que personne n'a demandée relève de…"
    choices: ["La surproduction", "Le mouvement inutile", "Les défauts", "L'inventaire"]
    answer: 0
    explanation: "Produire plus, ou plus tôt, que ce dont le client a besoin, c'est de la surproduction. En logiciel, ce sont les fonctionnalités « au cas où »."
  - type: qcm
    question: "Que représente une Value Stream Map (VSM) ?"
    choices: ["L'organigramme d'une DSI", "Le flux de bout en bout d'un produit ou service, avec temps à valeur ajoutée et temps d'attente", "Le budget d'un projet", "La liste des risques d'un processus"]
    answer: 1
    explanation: "La VSM montre chaque étape, les délais d'attente entre étapes et le temps réellement productif. Elle sert à repérer où le flux se bloque."
  - type: qcm
    question: "Dans un système Kanban, à quoi sert une limite de travail en cours (WIP limit) ?"
    choices: ["À accélérer chaque tâche individuellement", "À empêcher de démarrer plus de travail qu'on ne peut en finir, pour réduire le temps de traversée", "À limiter le nombre de personnes dans l'équipe", "À fixer la durée des sprints"]
    answer: 1
    explanation: "Limiter le WIP fait remonter les blocages et réduit le lead time (loi de Little : délai = travail en cours ÷ débit)."
  - type: qcm
    question: "Quel est l'ordre des étapes du cycle PDCA (roue de Deming) ?"
    choices: ["Plan, Do, Check, Act", "Plan, Design, Code, Approve", "Prepare, Deliver, Control, Adjust", "Define, Measure, Analyze, Control"]
    answer: 0
    explanation: "PDCA : planifier, réaliser, vérifier, agir (ajuster ou standardiser). DMAIC, la démarche du Six Sigma, a cinq étapes : Define, Measure, Analyze, Improve, Control."
  - type: qcm
    question: "Les « 5 pourquoi » servent à…"
    choices: ["Prioriser un backlog", "Remonter à la cause racine d'un problème", "Évaluer la satisfaction client", "Estimer la charge d'une tâche"]
    answer: 1
    explanation: "On demande « pourquoi ? » de manière répétée, généralement environ cinq fois, pour dépasser le symptôme. C'est souvent complété par un diagramme d'Ishikawa."
  - type: ouverte
    question: "Cite trois gaspillages typiques que tu observes dans ton équipe de développement en entreprise, et une contre-mesure pour chacun."
    answer: "Exemples attendus : attente (PR non relues pendant des jours → limite de WIP et créneau quotidien de revue) ; défauts (bugs découverts en recette → tests automatisés et définition de « terminé ») ; changements de contexte (trop de tâches en parallèle → une tâche à la fois, Kanban) ; surproduction (fonctionnalités peu utilisées → mesure d'usage, MVP) ; sur-traitement (documentation que personne ne lit → documentation au juste besoin)."
  - type: ouverte
    question: "Quelle différence fais-tu entre lead time et temps de cycle, et lequel compte pour le client ?"
    answer: "Le lead time court de la demande du client à la livraison. Le temps de cycle court du début effectif du travail à sa fin. C'est le lead time que le client ressent ; l'écart entre les deux révèle le temps passé à attendre dans le backlog."
---

## Objectifs du module

L'atelier vise à t'apprendre à **voir le gaspillage** dans un processus informatique, puis à le réduire de façon mesurable. Attends-toi à beaucoup de pratique : cartographie d'un flux réel ou simulé, jeu de rôle, chantier Kaizen en groupe.

À la sortie, tu dois savoir :

- expliquer les cinq principes du Lean et les appliquer à un service IT ;
- reconnaître les huit gaspillages dans un contexte numérique ;
- construire une cartographie de la chaîne de valeur (VSM) et calculer son efficacité ;
- animer une petite démarche d'amélioration continue (PDCA, Kaizen, 5 pourquoi) ;
- choisir des indicateurs de flux pertinents.

## Notions clés et vocabulaire

### Les cinq principes du Lean

1. **Valeur** : ce que le client est prêt à payer.
2. **Chaîne de valeur** : toutes les étapes qui produisent cette valeur, avec ou sans valeur ajoutée.
3. **Flux** : faire avancer le travail sans arrêts ni allers-retours.
4. **Flux tiré** : ne produire que ce qui est demandé, au moment où c'est demandé.
5. **Perfection** : améliorer en continu, sans fin.

### Les huit gaspillages, version IT

| Gaspillage | En informatique |
| --- | --- |
| Surproduction | Fonctionnalités inutilisées, rapports que personne ne lit |
| Attente | Ticket bloqué en validation, environnement indisponible |
| Transport | Transferts de tickets entre équipes, escalades multiples |
| Sur-traitement | Validations en cascade, documentation au-delà du besoin |
| Stocks | Backlog obèse, branches non fusionnées, code non déployé |
| Mouvements | Changements de contexte, recherche d'information |
| Défauts | Bugs, incidents, retours en arrière |
| Talents inexploités | Équipe non consultée sur les améliorations |

### Autres termes à connaître

- **Muda, Mura, Muri** : gaspillage, irrégularité, surcharge.
- **Kaizen** : petites améliorations continues portées par les équipes. Un *Kaizen event* est un atelier court et ciblé.
- **Gemba** : « le terrain », là où le travail se fait. Aller voir plutôt que supposer.
- **Andon** : signal qui stoppe le flux dès qu'un défaut apparaît. Une CI rouge qui bloque la fusion en est l'équivalent.
- **Poka-yoke** : détrompeur, mécanisme qui rend l'erreur impossible (validation de formulaire, typage strict, hook de pré-commit).
- **Lead time, temps de cycle, débit, WIP** : les quatre mesures du flux. Elles sont liées par la loi de Little : *lead time moyen = WIP moyen ÷ débit*.
- **Efficacité du flux** : temps à valeur ajoutée ÷ lead time total. Elle tombe souvent sous 15 % en IT.

## Cadres et méthodes de référence

- **Lean IT** : transposition du Toyota Production System aux services informatiques. Il existe des certifications Lean IT, délivrées par la Lean IT Association.
- **Kanban** (méthode de David J. Anderson) : visualiser, limiter le WIP, gérer le flux, rendre les règles explicites, boucles de feedback.
- **PDCA** et **DMAIC** (Six Sigma) : deux cycles d'amélioration. Le Lean Six Sigma combine réduction du gaspillage et réduction de la variabilité.
- **ITIL (Version 5)**, sortie en février 2026 : l'amélioration continue y reste une pratique centrale, et le Lean nourrit sa notion de chaîne de valeur.
- **DevOps** : le Lean est l'une de ses racines (petits lots, flux, feedback rapide).

## Exemples concrets en entreprise

- **Support N1/N2** : une VSM révèle que 70 % du délai de résolution est de l'attente entre deux escalades. Contre-mesure : un N1 capable de résoudre les dix incidents les plus fréquents (base de connaissances, scripts).
- **Mise en production** : passer d'une livraison mensuelle à des déploiements quotidiens réduit le stock de code non livré et la taille de chaque risque.
- **Demandes d'accès** : cinq validations successives pour un accès en lecture. Le Kaizen en supprime trois, sans risque supplémentaire.

> **Calcul type de VSM.** Analyse 2 h, attente 3 jours, développement 6 h, attente revue 2 jours, revue 1 h, attente déploiement 4 jours. En comptant 8 h ouvrées par jour, le temps à valeur ajoutée vaut 9 h et le lead time 81 h (9 jours ouvrés plus 9 h de travail). L'efficacité du flux est de 11 %.

## Et pour toi, développeur en alternance

- Ton équipe a forcément un tableau de tickets : observe où les cartes stagnent. C'est ta matière pour l'atelier et pour ton dossier professionnel.
- Les PR qui attendent leur revue sont le gaspillage n° 1 de beaucoup d'équipes. Propose une limite de WIP sur la colonne « En revue ».
- Automatiser un test, un lint ou un déploiement, c'est du poka-yoke : tu fais déjà du Lean sans le nommer.
