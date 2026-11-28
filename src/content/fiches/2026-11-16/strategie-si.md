---
title: "Stratégie S.I : diagnostiquer l'existant et comprendre les enjeux"
week: "2026-11-16"
module: strategie-si
moduleTitle: "Élaboration d'une stratégie S.I"
kind: cours
instructor: "H.G."
summary: "Première journée du module : pourquoi une stratégie S.I, comment lire la stratégie de l'entreprise, et comment diagnostiquer le S.I existant (cartographie, dette technique, coûts, satisfaction). La suite le 11 décembre."
tags: [stratégie, diagnostic, dette technique, TCO, cartographie, Porter]
askInClass:
  - "Quelles données collecter en priorité pour un diagnostic rapide quand on a peu de temps ?"
  - "Comment chiffrer la dette technique de façon crédible pour une direction générale ?"
  - "Le DSI doit-il siéger au comité de direction pour qu'une stratégie S.I fonctionne ?"
quiz:
  - type: qcm
    question: "Quel est le point de départ d'une stratégie S.I ?"
    choices: ["Le catalogue des technologies à la mode", "La stratégie et les objectifs de l'entreprise", "Le budget de l'année précédente", "Les envies de l'équipe technique"]
    answer: 1
    explanation: "Le S.I sert la stratégie de l'entreprise. On part des objectifs métiers, puis on en déduit les capacités S.I nécessaires."
  - type: qcm
    question: "Que mesure le TCO ?"
    choices: ["Le temps de chargement d'une page", "Le coût complet de possession d'une solution sur sa durée de vie", "Le taux de couverture des tests", "Le nombre total d'utilisateurs"]
    answer: 1
    explanation: "Le Total Cost of Ownership inclut l'acquisition, mais aussi l'exploitation, la maintenance, le support, la formation et la sortie."
  - type: qcm
    question: "La dette technique désigne…"
    choices: ["Un emprunt bancaire de la DSI", "Le coût futur induit par des choix techniques rapides ou dépassés aujourd'hui", "Les licences impayées", "Le retard d'un projet"]
    answer: 1
    explanation: "Comme une dette financière, elle génère des « intérêts » : chaque évolution coûte plus cher tant qu'on ne la rembourse pas."
  - type: qcm
    question: "Dans la chaîne de valeur de Porter, le S.I est classé parmi…"
    choices: ["Les activités principales", "Les activités de soutien (infrastructure, technologie)", "Les concurrents", "Les clients"]
    answer: 1
    explanation: "Le développement technologique est une activité de soutien. Mais le S.I irrigue aujourd'hui toutes les activités principales."
  - type: qcm
    question: "Lequel de ces éléments relève de l'analyse externe dans un diagnostic ?"
    choices: ["La dette technique", "Les compétences de l'équipe", "Une nouvelle réglementation sectorielle", "Le taux de disponibilité des serveurs"]
    answer: 2
    explanation: "La réglementation fait partie de l'environnement (le « L » de PESTEL). Les trois autres éléments relèvent du diagnostic interne."
  - type: qcm
    question: "Le ratio run / build oppose…"
    choices: ["Le coût du cloud et celui du sur site", "Le budget de fonctionnement courant et celui des projets de transformation", "Les développeurs et les ops", "Les achats et les ventes"]
    answer: 1
    explanation: "Une DSI dont 80 % du budget part dans le run (le maintien en conditions opérationnelles) a peu de marge pour transformer."
  - type: qcm
    question: "Une application critique, ancienne et que plus personne ne sait faire évoluer est souvent qualifiée de…"
    choices: ["Shadow IT", "Legacy, ou système hérité", "SaaS", "MVP"]
    answer: 1
    explanation: "Le legacy est un enjeu central des diagnostics : risque élevé, coût de maintien, dépendance à des compétences rares."
  - type: qcm
    question: "Le shadow IT désigne…"
    choices: ["Les systèmes de sauvegarde", "Les outils utilisés par les métiers sans validation ni pilotage de la DSI", "Le S.I d'un concurrent", "Les serveurs de secours"]
    answer: 1
    explanation: "C'est souvent le signal d'un besoin métier mal couvert : un excellent indice pour le diagnostic."
  - type: ouverte
    question: "Liste les sources d'information que tu mobiliserais pour diagnostiquer le S.I de ton entreprise d'alternance."
    answer: "Entretiens avec la direction et les métiers ; cartographie applicative et technique ; inventaire des applications (âge, technologie, éditeur, criticité) ; budget run / build ; contrats et licences ; indicateurs d'exploitation (incidents, disponibilité) ; enquête de satisfaction des utilisateurs ; audits passés (sécurité, conformité) ; ressources et compétences de la DSI ; shadow IT repéré."
  - type: ouverte
    question: "Explique avec un exemple pourquoi la dette technique est un sujet stratégique et pas seulement technique."
    answer: "Exemple : un site e-commerce sur un framework obsolète. Chaque nouvelle fonctionnalité prend trois fois plus de temps, des failles ne sont plus corrigées, et les recrutements sont difficiles. Conséquences : le time-to-market se dégrade face aux concurrents, le risque d'incident ou de fuite augmente, les coûts montent. La décision (refonte, migration progressive) engage budget et calendrier : c'est un arbitrage de direction."
---

## Objectifs du module

Cette première journée pose le **pourquoi** et le **diagnostic** ; la seconde (11 décembre) construira la **cible** et la **feuille de route**.

- Comprendre l'**alignement** entre stratégie d'entreprise et S.I.
- Lire une stratégie d'entreprise et en tirer des enjeux pour le S.I.
- Mener un **diagnostic** interne et externe du S.I.
- Parler le langage de la direction : coûts, valeur, risques.

## Notions clés et vocabulaire

### Diagnostic interne

- **Patrimoine applicatif** : inventaire, âge, technologies, criticité, couverture fonctionnelle.
- **Dette technique** et **legacy**.
- **Coûts** : TCO, ratio run / build, coût par utilisateur.
- **Organisation** : compétences, sourcing (interne, prestataires), gouvernance.
- **Qualité de service** : incidents, disponibilité, satisfaction des utilisateurs.
- **Shadow IT** : ce que les métiers font sans la DSI.

### Diagnostic externe

**PESTEL** (politique, économique, social, technologique, environnemental, légal), concurrents, tendances technologiques (IA générative, cloud, souveraineté), réglementation (NIS2, RGPD, AI Act).

### Outils de synthèse

**SWOT**, **chaîne de valeur de Porter**, **cartographie des capacités**, **matrice de McFarlan**.

## Cadres et référentiels

- **COBIT 7** (sorti en octobre 2026) pour la gouvernance et l'alignement.
- **TOGAF** phases préliminaire et A (vision d'architecture).
- **ISO/IEC 38500** : le principe « stratégie ».
- Le baromètre annuel du **Cigref** et ses publications : une bonne source pour situer les pratiques des grandes DSI françaises.

## Exemples concrets en entreprise

- Une banque régionale découvre que 70 % de son budget S.I part dans la maintenance du legacy : la stratégie prévoit un plan de modernisation progressif.
- Une enseigne repère des dizaines d'abonnements SaaS payés par les métiers : le shadow IT révèle des besoins de collaboration non couverts.

## Et pour toi, développeur en alternance

- Tu touches la dette technique tous les jours : sais-tu l'expliquer en termes de coût et de risque à un non-technicien ?
- Situe ton application dans le patrimoine de l'entreprise : critique ou non, legacy ou récente, et pourquoi.
