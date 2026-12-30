---
title: "Informatique responsable : mesurer et réduire l'impact du numérique"
week: "2027-01-04"
module: informatique-responsable-rse
moduleTitle: "Informatique responsable & RSE"
kind: cours
instructor: "S.M."
summary: "Première séance du module : impacts environnementaux et sociaux du numérique, analyse du cycle de vie, cadre réglementaire français et européen (loi REEN, RGESN, CSRD), et leviers concrets d'écoconception et d'accessibilité pour une DSI et une équipe de développement."
tags: [numérique responsable, RSE, Green IT, écoconception, RGESN, REEN, CSRD, ACV, accessibilité]
askInClass:
  - "Quels indicateurs une DSI doit-elle suivre en priorité pour son empreinte : énergie, équipements, émissions par utilisateur ?"
  - "Le RGESN est-il obligatoire pour les entreprises privées, ou seulement une bonne pratique ?"
  - "Comment mesurer l'empreinte d'une application web ou d'un usage d'IA générative de façon crédible ?"
  - "Après l'Omnibus, la CSRD concerne-t-elle encore les entreprises de taille intermédiaire, et que doit fournir la DSI ?"
quiz:
  - type: qcm
    question: "Selon les études ADEME-Arcep, quelle phase du cycle de vie concentre la majorité de l'empreinte carbone du numérique en France ?"
    choices: ["L'usage des centres de données", "La fabrication des terminaux", "Le transport des données sur les réseaux", "La fin de vie des équipements"]
    answer: 1
    explanation: "La fabrication des équipements, surtout des terminaux (écrans, téléviseurs, ordinateurs, smartphones), pèse le plus. Allonger la durée de vie du matériel est donc le premier levier."
  - type: qcm
    question: "Que signifie RGESN ?"
    choices: ["Règlement général sur l'énergie des serveurs numériques", "Référentiel général d'écoconception de services numériques", "Registre général des émissions du secteur numérique", "Référentiel de gestion environnementale des systèmes en nuage"]
    answer: 1
    explanation: "Le RGESN (Arcom, Arcep, ADEME, DINUM) propose des critères d'écoconception sur toute la vie d'un service : stratégie, UX, contenus, front, back, hébergement, IA."
  - type: qcm
    question: "Quelle méthode évalue les impacts d'un produit sur plusieurs critères, de l'extraction des matières à la fin de vie ?"
    choices: ["L'analyse de cycle de vie (ACV)", "Le bilan comptable", "L'analyse SWOT", "Le PUE"]
    answer: 0
    explanation: "L'ACV (normes ISO 14040 et 14044) est multicritère : climat, ressources abiotiques, eau… Elle évite de déplacer un impact d'une étape à une autre."
  - type: qcm
    question: "Le PUE (Power Usage Effectiveness) d'un centre de données mesure…"
    choices: ["La part d'énergie renouvelable", "Le rapport entre l'énergie totale du site et l'énergie consommée par les équipements informatiques", "Le taux d'occupation des serveurs", "Les émissions de CO2 par requête"]
    answer: 1
    explanation: "Un PUE de 1,3 signifie que 30 % d'énergie s'ajoutent pour le refroidissement et l'alimentation. Il ne dit rien de l'efficacité du code ni de l'origine de l'électricité."
  - type: qcm
    question: "Dans la RSE, quels sont les trois piliers traditionnels ?"
    choices: ["Technique, financier, juridique", "Environnemental, social, économique (gouvernance)", "Sécurité, disponibilité, intégrité", "Client, fournisseur, actionnaire"]
    answer: 1
    explanation: "La RSE (ISO 26000) couvre environnement, social et gouvernance économique. Les critères ESG des investisseurs en reprennent la logique."
  - type: qcm
    question: "Quelle obligation la loi REEN de 2021 a-t-elle introduite pour les communes de plus de 50 000 habitants ?"
    choices: ["Interdire les centres de données", "Définir une stratégie numérique responsable", "Passer au logiciel libre", "Publier leur PUE"]
    answer: 1
    explanation: "La loi REEN (réduction de l'empreinte environnementale du numérique) impose une stratégie numérique responsable aux collectivités concernées. Elle a aussi renforcé la lutte contre l'obsolescence et introduit l'écoconception dans la formation des ingénieurs."
  - type: qcm
    question: "Parmi ces pratiques de développement, laquelle réduit le plus directement la charge serveur et réseau ?"
    choices: ["Ajouter des animations de chargement", "Mettre en cache, compresser et paginer les réponses", "Multiplier les appels à des API tierces", "Charger toutes les images en haute définition"]
    answer: 1
    explanation: "Cache, compression, pagination et chargement différé réduisent la quantité de données transférées et calculées. C'est souvent aussi un gain de performance perçue."
  - type: qcm
    question: "En France, quel référentiel encadre l'accessibilité numérique des services en ligne ?"
    choices: ["Le RGAA", "Le RGPD", "Le RGS", "L'ISO 27001"]
    answer: 0
    explanation: "Le RGAA (version 4.1) transpose les WCAG. Depuis juin 2025, l'Acte européen sur l'accessibilité étend les obligations à de nombreux services privés (commerce en ligne, banque, transport)."
  - type: ouverte
    question: "Propose trois actions pour réduire l'empreinte d'une application métier existante, en précisant comment tu mesurerais le gain."
    answer: "Exemples : supprimer les fonctionnalités inutilisées (mesure : statistiques d'usage, poids des pages) ; optimiser les requêtes et mettre en cache (mesure : temps de réponse, CPU, nombre de requêtes) ; réduire le poids des pages (images compressées, lazy loading ; mesure : EcoIndex, Lighthouse) ; purger ou archiver les données (mesure : volume stocké) ; rendre l'application utilisable sur d'anciens terminaux pour éviter le renouvellement. Toujours fixer une mesure avant/après."
  - type: ouverte
    question: "Pourquoi l'effet rebond peut-il annuler les gains d'efficacité du numérique ? Donne un exemple."
    answer: "Quand une technologie devient plus efficace ou moins chère, son usage augmente, et la consommation totale peut croître. Exemple : la vidéo mieux compressée a permis la haute définition et le streaming permanent ; l'IA générative moins chère par requête est utilisée partout. La sobriété (questionner le besoin) complète donc l'efficacité."
---

## Objectifs du module

Le numérique représente environ 4,4 % de l'empreinte carbone de la France (étude ADEME-Arcep, mise à jour 2025), avec une part qui augmente du fait des centres de données et de l'IA. Ce module montre comment une organisation et une équipe de développement peuvent agir. Tu vas apprendre à :

- comprendre les impacts environnementaux **et sociaux** du numérique sur tout le cycle de vie ;
- situer l'informatique responsable dans la **RSE** de l'entreprise ;
- connaître le cadre réglementaire français et européen ;
- appliquer des leviers concrets : achats, durée de vie, écoconception, accessibilité, gouvernance des données.

## Notions clés et vocabulaire

- **Green IT**, **IT for Green** (le numérique au service de la transition), **numérique responsable** (qui ajoute le social et l'éthique).
- **ACV** (analyse de cycle de vie) : fabrication, distribution, usage, fin de vie ; impacts multicritères.
- **Scopes 1, 2, 3** du bilan GES (gaz à effet de serre) : le scope 3 (achats, matériel, cloud) domine pour une DSI.
- **PUE**, **WUE** (eau), **taux d'utilisation** des serveurs.
- **Obsolescence** matérielle et logicielle, **reconditionnement**, **DEEE** (déchets d'équipements électriques et électroniques).
- **Écoconception** : faire moins (sobriété fonctionnelle) et faire mieux (efficience technique).
- **Effet rebond**.
- **Accessibilité**, **inclusion numérique**, **éthique** (données, IA, conditions de travail dans la chaîne d'approvisionnement).

### Où se trouvent les leviers d'une DSI

| Levier | Exemple d'action | Indicateur |
| --- | --- | --- |
| Achats | Critères environnementaux, matériel reconditionné | Part de reconditionné |
| Durée de vie | Passer de 3 à 5 ans pour les portables | Âge moyen du parc |
| Hébergement | Mutualiser, éteindre les environnements hors production la nuit | Taux d'utilisation, kWh |
| Applications | Écoconception, suppression des fonctionnalités mortes | Poids des pages, EcoIndex |
| Données | Purge, archivage, durées de conservation | Volume stocké |
| IA | Choisir un modèle proportionné au besoin | Requêtes, énergie estimée |

## Cadres et référentiels

- **Loi AGEC** (2020) : indice de réparabilité, lutte contre l'obsolescence.
- **Loi REEN** (2021) : stratégie numérique responsable des collectivités, écoconception dans les formations.
- **RGESN** (version 2024) : 78 critères d'écoconception de services numériques ; obligatoire de fait pour certains acteurs publics, bonne pratique ailleurs.
- **CSRD** (directive européenne sur le reporting de durabilité) et normes **ESRS** : le paquet Omnibus I adopté en 2026 a fortement réduit son champ (entreprises de plus de 1 000 salariés et environ 450 M€ de chiffre d'affaires) et décalé le calendrier. Vérifie les seuils définitifs en cours.
- **ISO 26000** (RSE), **ISO 14001** (management environnemental), **ISO 14040/14044** (ACV).
- **GR491** de l'INR (Institut du numérique responsable) et le **label NR** ; **Green Software Foundation** et sa norme **SCI** (ISO/IEC 21031:2024) pour l'intensité carbone d'un logiciel.
- **RGAA 4.1** et **Acte européen sur l'accessibilité** (en vigueur depuis juin 2025).

## Exemples concrets en entreprise

- Une banque allonge la durée de vie de ses postes de 4 à 6 ans et réduit de près d'un tiers l'empreinte de son parc.
- Une DSI éteint automatiquement ses environnements de recette le soir et le week-end : moins de facture cloud, moins d'énergie. C'est l'alliance du **FinOps** et du Green IT.
- Un site de commerce en ligne allège ses pages, gagne en temps de chargement et en taux de conversion, et se met en conformité RGAA en même temps.

## Et pour toi, développeur en alternance

- Mesure une page de ton application avec **EcoIndex** ou **Lighthouse** et compare avant/après une optimisation : un bon exemple chiffré pour ton dossier.
- Les réflexes utiles : pagination, cache, compression, images adaptées, requêtes SQL indexées, suppression du code mort et des dépendances inutiles.
- Interroge le besoin : une fonctionnalité peu utilisée a un coût de maintenance et un coût environnemental.
- Ce module rejoint le Lean IT de décembre : supprimer le gaspillage, c'est aussi réduire l'impact.
