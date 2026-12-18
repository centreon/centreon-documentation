---
id: release-notes
description: "Nouveautés et améliorations de chaque version de Centreon Experience Monitoring : gestion des jetons, sondes internes, parcours utilisateurs, etc."
title: Centreon Experience Monitoring - notes de release
---

## 17 décembre 2026

**Connexion avec un code MFA dans les parcours utilisateurs**

Les parcours utilisateurs peuvent désormais se connecter à des sites protégés par une authentification multifacteur (MFA). Ajoutez une [variable TOTP](configuration/user-journey/create-a-scenario.md#se-connecter-avec-un-code-mfa-totp) contenant la clé d'application d'authentification du compte de service du parcours, puis insérez-la dans le formulaire de connexion : à chaque exécution, la sonde calcule un nouveau code à partir de cette clé. Seuls les codes TOTP sont pris en charge, pas les notifications push, les SMS ou les emails. Si vous hébergez des [sondes internes](configuration/user-journey/stm-zones.md), mettez-les à jour en [version 1.0.6](stm-zones-release-notes.md#106) et vérifiez que l'horloge de la machine qui héberge la sonde est synchronisée (NTP).

**Correction de la mesure du Speed Index**

Correction d'un bug qui empêchait, dans certains cas, de mesurer le [Speed Index](experience-monitoring-glossary.md#speed-index).

## 25 novembre 2026

**Identifiants secrets dans les parcours utilisateurs**

Les variables de parcours, ainsi que les en-têtes HTTP et cookies injectés, peuvent désormais être marqués comme [secrets](configuration/user-journey/create-a-scenario.md#protéger-les-identifiants) : une fois enregistrée, une valeur secrète n'est plus jamais affichée et peut seulement être remplacée. Le mot de passe d'authentification HTTP est toujours secret. Les sondes masquent les valeurs secrètes dans tout ce qu'elles envoient. Si vous hébergez des [sondes internes](configuration/user-journey/stm-zones.md), [mettez-les à jour](configuration/user-journey/stm-zones.md#mettre-à-jour-une-sonde) vers la version 1.0.5.

**Les étapes de formulaire échouent si un champ est introuvable**

Sur les sondes publiques comme internes, une étape de formulaire échoue désormais immédiatement lorsqu'un de ses champs est introuvable, au lieu d'échouer plus tard sur une étape sans rapport. Les parcours qui reposaient sur un champ ignoré silencieusement vont se mettre à échouer.

**Notes de release des sondes internes (zones STM)**

Les changements de chaque version de la sonde interne sont désormais listés dans les [notes de release des sondes internes](stm-zones-release-notes.md).

## 9 novembre 2026

**Quanta devient Centreon Experience Monitoring**

Le produit change de nom et adopte l'identité visuelle Centreon. Vos identifiants, données, configurations et historiques sont inchangés, et aucune action n'est nécessaire pour continuer à utiliser le service.

**Interface et emails repensés**

L'interface, la page de connexion, les emails, alertes et rapports font peau neuve. Les textes de l'interface ont été revus pour plus de clarté, et les liens pointent désormais vers la documentation, le support et la communauté The Watch de Centreon. L'application Slack a également été mise à jour : nouveau nom, logo et libellés des notifications.

**Nouvelle adresse de l'application**

L'application est désormais accessible sur [https://exp.mycentreon.com](https://exp.mycentreon.com). L'ancienne adresse, `https://app.quanta.io`, continue de fonctionner et redirigera ensuite vers la nouvelle, à une date annoncée à l'avance.

**Ce que nous vous recommandons**

Mettez à jour vos favoris, et utilisez la nouvelle adresse dans vos scripts et intégrations API plutôt que de compter sur la redirection : certains clients HTTP ne suivent pas les redirections, ou perdent l'authentification lorsqu'ils sont redirigés vers un autre domaine. Si votre réseau n'autorise que certains domaines, ajoutez `exp.mycentreon.com`, en particulier si vous hébergez des [sondes internes](configuration/user-journey/stm-zones.md). Les objets des emails ayant changé, vérifiez vos éventuelles règles de tri basées sur ces objets.

## 8 septembre 2026

**Gestion des jetons repensée**

Vous pouvez désormais créer, suivre et révoquer vos jetons d'accès depuis une interface unique et centralisée. Vous gagnez en visibilité, et la sécurité globale est renforcée.

**Sondes internes (zones STM) disponibles pour tous les utilisateurs**

Grâce à une sonde déployée directement dans votre infrastructure, vous pouvez désormais superviser vos applications internes et intranet avec le même niveau de détail que vos sites publics.

## 22 juin 2026

**Diagnostic facilité : téléchargement des logs de la sonde**

Lorsqu'un parcours utilisateur échoue, vous pouvez désormais télécharger les logs de la sonde directement depuis la vue de l'incident. Vous comprenez ainsi plus rapidement ce qui s'est passé.

**Améliorations de la sécurité**

La plateforme utilise désormais les dernières versions de Ruby et de Rails. Cette mise à jour majeure améliore les performances, la sécurité et la maintenabilité à long terme de l'application. Elle introduit également une nouvelle clé de signature : tous les utilisateurs seront déconnectés une fois lors du déploiement et devront se reconnecter. Les sessions « Se souvenir de moi » sont également réinitialisées.

## 2 février 2026

Cette version apporte un ensemble d'améliorations aux **parcours utilisateurs** et aux **tableaux de bord**, pour des scénarios plus clairs et des tableaux de bord plus parlants.

Les parcours utilisateurs disposent d'une nouvelle action [**Exécuter un script**](/configuration/user-journey/create-a-scenario.md), qui permet d'exécuter du JavaScript directement dans le navigateur pour des cas d'usage plus avancés. La vue d'ensemble du parcours a aussi été améliorée : le Hero Time est désormais la métrique par défaut (à la place du Speed Index), ce qui donne une vision plus claire des performances de chaque étape.

Côté tableaux de bord, deux nouveaux widgets sont disponibles. Vous pouvez désormais épingler une capture d'écran d'un site web sous forme de widget directement depuis la **Vue Globale**, et suivre l'état de santé de vos parcours dans le temps grâce au nouveau widget **Statut du parcours utilisateur**.
