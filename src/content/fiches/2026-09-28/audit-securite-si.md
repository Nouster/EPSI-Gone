---
title: "Audit de la sécurité d'un S.I : fondamentaux et démarche"
week: "2026-09-28"
module: audit-securite-si
moduleTitle: "Audit et contrôle de la sécurité d'un S.I"
kind: cours
instructor: "J.E."
summary: "Première journée du module : critères de sécurité, menace et vulnérabilité, familles d'audit, ISO 27001:2022 et conduite d'un audit selon ISO 19011. La suite, les 17 et 18 novembre, approfondit les contrôles techniques."
tags: [audit, ISO 27001, ISO 19011, DICP, PASSI, risque, pentest]
askInClass:
  - "Quelle différence concrète entre un audit de conformité ISO 27001 et un test d'intrusion, et qui commande l'un ou l'autre ?"
  - "Comment un auditeur garde-t-il son indépendance quand il audite son propre employeur ?"
  - "Quelles compétences faut-il pour devenir auditeur PASSI ?"
quiz:
  - type: qcm
    question: "Que désigne le sigle DICP (ou DICT) ?"
    choices: ["Disponibilité, intégrité, confidentialité, preuve (ou traçabilité)", "Données, infrastructure, contrôle, protection", "Détection, investigation, correction, prévention", "Domaine, identité, chiffrement, politique"]
    answer: 0
    explanation: "Ce sont les critères de sécurité d'un actif. La preuve, ou traçabilité, permet d'imputer une action et de la prouver."
  - type: qcm
    question: "Un risque se décrit comme la combinaison de…"
    choices: ["Un coût et un délai", "Une menace exploitant une vulnérabilité, avec un impact et une vraisemblance", "Un pare-feu et un antivirus", "Une norme et un audit"]
    answer: 1
    explanation: "Risque = vraisemblance × gravité (impact). La menace exploite une vulnérabilité d'un actif."
  - type: qcm
    question: "Combien de mesures de sécurité l'annexe A de l'ISO/IEC 27001:2022 contient-elle ?"
    choices: ["114", "93", "50", "133"]
    answer: 1
    explanation: "93 mesures réparties en quatre thèmes : organisationnelles (37), humaines (8), physiques (14) et technologiques (34). La version 2013 en comptait 114."
  - type: qcm
    question: "Quelle norme fournit les lignes directrices pour auditer un système de management ?"
    choices: ["ISO 19011", "ISO 9001", "ISO 31000", "ISO 22301"]
    answer: 0
    explanation: "ISO 19011 décrit les principes et la conduite d'un audit. ISO 31000 porte sur le management du risque, ISO 22301 sur la continuité d'activité."
  - type: qcm
    question: "En France, PASSI désigne…"
    choices: ["Un logiciel de scan", "Les prestataires d'audit de la sécurité des S.I qualifiés par l'ANSSI", "Une norme européenne", "Un type de pare-feu"]
    answer: 1
    explanation: "Les PASSI sont qualifiés par l'ANSSI pour des audits d'architecture, de configuration, de code source, organisationnels et des tests d'intrusion."
  - type: qcm
    question: "Un test d'intrusion « boîte noire » signifie que l'auditeur…"
    choices: ["A accès au code source", "Ne dispose d'aucune information préalable sur la cible", "Travaille de nuit", "N'a pas d'autorisation écrite"]
    answer: 1
    explanation: "Boîte noire : aucune information ; grise : informations partielles (un compte utilisateur, par exemple) ; blanche : accès complet. Un test d'intrusion exige toujours une autorisation écrite."
  - type: qcm
    question: "Lors d'un audit, une non-conformité majeure correspond à…"
    choices: ["Une remarque de forme", "L'absence ou la défaillance d'une exigence qui remet en cause l'efficacité du système", "Une piste d'amélioration", "Une observation positive"]
    answer: 1
    explanation: "Majeure : l'exigence n'est pas satisfaite de façon systémique. Mineure : défaillance ponctuelle. Puis viennent les observations et les opportunités d'amélioration."
  - type: qcm
    question: "La défense en profondeur consiste à…"
    choices: ["Tout miser sur un pare-feu très performant", "Superposer plusieurs couches de protection indépendantes", "Cacher le fonctionnement du système", "Chiffrer uniquement les sauvegardes"]
    answer: 1
    explanation: "Si une barrière cède, la suivante protège encore : réseau, système, application, données, humain."
  - type: ouverte
    question: "Décris les grandes étapes d'un audit de sécurité, de la commande au rapport."
    answer: "Lettre de mission ou convention (périmètre, objectifs, critères, autorisations) ; préparation (analyse documentaire, plan d'audit) ; réunion d'ouverture ; collecte de preuves (entretiens, revue de configurations, tests techniques, échantillonnage) ; analyse et qualification des écarts ; réunion de clôture ; rapport (constats, niveau de risque, recommandations priorisées) ; suivi du plan d'actions."
  - type: ouverte
    question: "Cite trois constats d'audit fréquents sur une application web et leur recommandation."
    answer: "Exemples : dépendances vulnérables (→ analyse de composition logicielle, mises à jour) ; absence d'authentification multifacteur sur l'administration (→ MFA) ; journaux insuffisants (→ journalisation des événements de sécurité, centralisation) ; secrets dans le code (→ coffre-fort de secrets) ; en-têtes de sécurité manquants (→ CSP, HSTS) ; contrôle d'accès défaillant (→ vérification côté serveur, cf. OWASP Top 10)."
---

## Objectifs du module

- Maîtriser le vocabulaire de la sécurité : actif, menace, vulnérabilité, risque, mesure.
- Distinguer les **familles d'audit** et savoir lequel commander selon le besoin.
- Connaître **ISO 27001** et la conduite d'un audit selon **ISO 19011**.
- Comprendre la valeur d'un rapport d'audit : constats, preuves, recommandations.

## Notions clés et vocabulaire

- **Actif** (ou bien support) : ce qui a de la valeur (données, application, serveur, personne).
- **Menace, vulnérabilité, risque** : la menace exploite une vulnérabilité ; le risque combine vraisemblance et gravité.
- **DICP** : disponibilité, intégrité, confidentialité, preuve.
- **Mesure de sécurité** : préventive, détective ou corrective ; organisationnelle ou technique.
- **SMSI** : système de management de la sécurité de l'information (ISO 27001), fondé sur le cycle PDCA.
- **Défense en profondeur**, **moindre privilège**, **cloisonnement**.

### Familles d'audit

| Type | Ce qu'on vérifie |
| --- | --- |
| Organisationnel | Politiques, processus, rôles, sensibilisation |
| Architecture | Conception réseau et système, cloisonnement |
| Configuration | Durcissement des serveurs, postes, équipements |
| Code source | Failles dans le code applicatif |
| Test d'intrusion | Exploitation réelle de vulnérabilités |
| Conformité | Écart avec une norme ou une réglementation |

## Cadres et référentiels

- **ISO/IEC 27001:2022** (certifiable) et **27002:2022** (guide des mesures) : 93 mesures en quatre thèmes.
- **ISO/IEC 27005:2022** : gestion des risques. **EBIOS Risk Manager** (ANSSI, version 1.5 de 2024) en est la méthode française.
- **ISO 19011** : conduite des audits.
- **Référentiel PASSI** de l'ANSSI.
- **OWASP Top 10** et **ASVS** pour la sécurité applicative.
- **NIS2** : la directive européenne est en cours de transposition en France (projet de loi « Résilience », adopté en première lecture à l'Assemblée le 17 novembre 2026).

## Exemples concrets en entreprise

- Avant une certification ISO 27001, l'entreprise réalise un audit à blanc pour identifier les écarts.
- Une start-up commande un test d'intrusion à la demande d'un grand client avant de signer.
- Un audit de configuration révèle des comptes d'administration partagés et sans MFA.

## Et pour toi, développeur en alternance

- Ton code sera audité un jour : connais l'**OWASP Top 10** et les règles de base (requêtes paramétrées, validation des entrées, gestion des secrets).
- Intègre l'analyse de sécurité dans la CI : SAST, analyse des dépendances, détection de secrets.
- Un rapport de pentest est une liste de tickets : sache estimer et prioriser leur correction.
