---
title: "Contrôle de la sécurité : indicateurs, revue des accès et journalisation"
week: "2026-11-16"
module: audit-securite-si
moduleTitle: "Audit et contrôle de la sécurité d'un S.I"
kind: cours
instructor: "J.E."
summary: "Suite du module de septembre : passer de l'audit ponctuel au contrôle continu. Gestion des identités et des accès, journalisation et supervision, gestion des vulnérabilités, et préparation de l'analyse de risques (atelier de janvier)."
tags: [contrôle, IAM, SIEM, vulnérabilités, CVE, CVSS, NIS2, ISO 27001]
askInClass:
  - "À quelle fréquence faut-il revoir les droits d'accès, et qui doit valider la revue ?"
  - "Comment prioriser des centaines de vulnérabilités remontées par un scanner ?"
  - "Que change concrètement la loi Résilience (NIS2) pour une entreprise de taille moyenne ?"
quiz:
  - type: qcm
    question: "Quel principe impose de n'accorder que les droits strictement nécessaires à une tâche ?"
    choices: ["La séparation des tâches", "Le moindre privilège", "La défense en profondeur", "Le besoin d'en connaître"]
    answer: 1
    explanation: "Moindre privilège : les droits minimaux. Le besoin d'en connaître s'applique à l'accès à l'information. La séparation des tâches empêche qu'une seule personne contrôle toute une opération sensible."
  - type: qcm
    question: "À quoi sert un SIEM ?"
    choices: ["À chiffrer les disques", "À collecter et corréler les journaux pour détecter des incidents de sécurité", "À gérer les mots de passe", "À sauvegarder les données"]
    answer: 1
    explanation: "Le SIEM (Security Information and Event Management) centralise les journaux, les corrèle et déclenche des alertes. Il est souvent exploité par un SOC."
  - type: qcm
    question: "Que mesure le score CVSS d'une vulnérabilité ?"
    choices: ["Son coût de correction", "Sa sévérité technique, sur une échelle de 0 à 10", "Le nombre de systèmes touchés", "Sa date de découverte"]
    answer: 1
    explanation: "CVSS évalue la sévérité intrinsèque. Pour prioriser, on la croise avec l'exposition, l'exploitation active (catalogue KEV de la CISA, score EPSS) et la criticité de l'actif."
  - type: qcm
    question: "Un identifiant de la forme CVE-2026-12345 désigne…"
    choices: ["Un logiciel malveillant", "Une vulnérabilité publiquement référencée", "Un correctif", "Une norme"]
    answer: 1
    explanation: "Common Vulnerabilities and Exposures : le catalogue public de référence des vulnérabilités connues."
  - type: qcm
    question: "Lors d'une revue des accès, on découvre le compte actif d'un salarié parti il y a six mois. C'est un défaut de…"
    choices: ["Chiffrement", "Processus de départ (gestion du cycle de vie des identités)", "Sauvegarde", "Disponibilité"]
    answer: 1
    explanation: "Le cycle arrivée, mobilité, départ doit être relié aux RH. C'est l'un des constats d'audit les plus fréquents."
  - type: qcm
    question: "Quelle directive européenne élargit fortement les obligations de cybersécurité à des milliers d'entités « essentielles » et « importantes » ?"
    choices: ["RGPD", "NIS2", "eIDAS", "DSP2"]
    answer: 1
    explanation: "NIS2 (2022). En France, sa transposition par la loi « Résilience » a été adoptée en première lecture à l'Assemblée le 17 novembre 2026, juste avant ce cours."
  - type: qcm
    question: "La différence entre un indicateur de pilotage (KPI) et un indicateur de risque (KRI), c'est que le KRI…"
    choices: ["Mesure la performance commerciale", "Signale une hausse de l'exposition à un risque, avant qu'il ne se réalise", "Est toujours financier", "Remplace l'audit"]
    answer: 1
    explanation: "Exemple de KRI : le pourcentage de serveurs non corrigés depuis plus de 30 jours. Il alerte avant l'incident."
  - type: qcm
    question: "Un contrôle de premier niveau est réalisé par…"
    choices: ["L'audit interne", "Les opérationnels eux-mêmes, dans leur activité quotidienne", "Un cabinet externe", "Le régulateur"]
    answer: 1
    explanation: "Les trois lignes de maîtrise : les opérationnels (1), les fonctions de contrôle comme risques, conformité et RSSI (2), l'audit interne (3)."
  - type: ouverte
    question: "Propose quatre indicateurs pour piloter la sécurité d'un S.I, avec leur cible."
    answer: "Exemples : taux de comptes à privilèges protégés par MFA (cible 100 %) ; délai moyen de correction des vulnérabilités critiques (moins de 15 jours) ; taux de couverture de l'EDR sur le parc (plus de 98 %) ; taux de salariés sensibilisés dans l'année (plus de 90 %) ; taux de réussite des tests de restauration de sauvegarde ; nombre de comptes orphelins détectés lors de la revue trimestrielle (0)."
  - type: ouverte
    question: "Quels événements une application métier devrait-elle journaliser pour être auditable ?"
    answer: "Authentifications (réussies et échouées), changements de droits, actions d'administration, accès et exports de données sensibles, modifications de configuration, erreurs de sécurité (jeton invalide, contrôle d'accès refusé). Chaque événement porte un horodatage synchronisé, l'identité, la source et le résultat. Pas de données sensibles en clair dans les journaux ; conservation et intégrité garanties."
---

## Objectifs du module

En septembre, tu as vu les fondamentaux de l'audit. Cette séance passe au **contrôle permanent** : comment s'assurer, entre deux audits, que la sécurité tient.

- Maîtriser la **gestion des identités et des accès** (IAM) et la revue des droits.
- Comprendre la **journalisation** et la **supervision** de sécurité.
- Gérer les **vulnérabilités** : détecter, prioriser, corriger, vérifier.
- Construire des **indicateurs** de sécurité (KPI, KRI).
- Préparer l'**atelier de cartographie des risques** des 25 janvier et 16 février.

## Notions clés et vocabulaire

- **IAM**, **PAM** (comptes à privilèges), **MFA**, **SSO**, **RBAC** (droits par rôle).
- **Cycle de vie des identités** : arrivée, mobilité, départ.
- **Revue des accès** : validation périodique des droits par les responsables.
- **SIEM**, **SOC**, **EDR / XDR**.
- **CVE**, **CVSS**, **EPSS**, catalogue **KEV** de la CISA.
- **Trois lignes de maîtrise** : opérationnels, contrôle, audit.
- **Plan de contrôle** : quels contrôles, à quelle fréquence, par qui, avec quelle preuve.

## Cadres et référentiels

- **ISO/IEC 27001:2022** : les mesures d'annexe A portant sur le contrôle d'accès, la journalisation, la surveillance et la gestion des vulnérabilités techniques.
- **Guide d'hygiène informatique de l'ANSSI** : 42 mesures essentielles.
- **CIS Controls** : un socle de contrôles priorisés.
- **NIS2** et la loi « Résilience » en cours d'adoption en France.
- **EBIOS Risk Manager** (version 1.5) : la méthode qui servira dans l'atelier de cartographie des risques.

## Exemples concrets en entreprise

- La revue trimestrielle des accès à l'ERP fait remonter 40 comptes de prestataires partis.
- Une vulnérabilité critique exploitée activement (inscrite au KEV) est corrigée en 48 heures, contre 30 jours pour la politique standard.
- Le SOC repère une connexion d'administration à 3 heures du matin depuis un pays inhabituel : le MFA a bloqué l'attaque.

## Et pour toi, développeur en alternance

- Tes applications produisent des journaux : rends-les exploitables (structurés, horodatés, sans secrets).
- Les alertes Dependabot ou Renovate, c'est de la gestion de vulnérabilités : ne les laisse pas s'empiler.
- Implémenter le RBAC proprement dans ton code facilite énormément les revues d'accès.
