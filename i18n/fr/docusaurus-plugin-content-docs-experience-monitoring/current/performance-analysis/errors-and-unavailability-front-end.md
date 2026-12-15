---
id: errors-and-unavailability-front-end
description: "Analysez les incidents de vos parcours utilisateurs grâce aux captures d'écran et au HAR, et identifiez la cause des erreurs courantes comme les timeouts."
title: Comprendre les erreurs & indisponibilités dans Experience Monitoring
--- 

>Le HAR de toutes les étapes peut être trouvé sous le screenshot d’incident afin d’aider vos développeurs à comprendre d’où venait les incidents.

## Comment visualiser la capture d’écran de l’incident ?

Le meilleur moyen pour déterminer l’anomalie est de vérifier la capture d’écran prise au moment de l’erreur, celle-ci est disponible en cliquant sur la partie rouge au dessus du scénario et en sélectionnant « Détails de l’incident »:

Lorsque les sondes Experience Monitoring détectent un incident sur votre scénario web, elles tentent d'enregistrer un screenshot de la page renvoyée pour vous permettre de diagnostiquer plus facilement.

Vous pouvez visualiser ce screenshot en cliquant sur le graph dans la zone rouge et en sélectionnant l'option "voir le screenshot".

![image](../assets/performance-analysis/errors-and-unavailability-1.png)

Une fenêtre s'ouvre alors et vous montrera la page renvoyée lors de l'incident.

![image](../assets/performance-analysis/errors-and-unavailability-2.png)

## Pourquoi n’ai-je pas de screenshot dans les détails de l’un de mes incidents ?

Nos sondes ne sont pas parvenues à prendre le screenshot. Cela arrive notamment lorsque le serveur n'a pas renvoyé de contenu (par exemple lors de l'erreur "Temps de l'étape expirée").

## Les types d’erreurs

### Chaîne / élément attendue non trouvée

À chaque étape du scénario, il est possible de paramétrer une chaine de caractère attendue sur la page, cela permet de vérifier que c’est bien la page attendue qui est ouverte par le scénario.

L’erreur « Chaîne attendue non trouvée » se produit quand la chaîne de caractère paramétrée n’est pas retrouvée sur la page.

Quelques raisons possibles:

- La page a été modifiée et la chaîne de caractère vérifiée n’existe plus dessus, il faut dans ce cas modifier la chaîne de caractère attendue pour que celle ci corresponde à un élément sur la page.
- La page n’existe plus et le scénario a été redirigé vers une page différente (produit qui n’existe plus par exemple), il faut dans ce cas mettre à jour le scénario pour qu’il appelle bien une page existante, et mettre à jour la chaîne attendue pour qu’elle corresponde à un élément sur la nouvelle page
- Plus rare, il se peut que la page ne se soit pas chargée entièrement.

### Timeout du parcours utilisateurs

Cela signifie que le parcours utilisateurs a mis plus de temps que le temps qui lui était accordé. Un scénario qui passe toutes les 3 minutes a 3 minutes maximum pour faire le parcours entier.

Il n’y a donc pas forcément d’erreur dans les actions, seulement pas assez de temps.

### Timeout de l’étape

Cela signifie que l’étape a pris plus de temps que le temps maximum qui lui est accordé.

Cela peut venir de plusieurs problèmes:

- Le temps de chargement est trop long
- Le temps de l’étape est trop court
- La vérification a faire est mal configurée: l’étape ne la trouvera jamais et donc attendra indéfiniment.

### Code de retour invalide

Lorsqu’une page web se charge, elle envoie un code pour confirmer qu’elle a été chargée correctement; le plus souvent le code 200. Ce code est vérifié par Experience Monitoring lors de l’execution du scénario.

Ainsi, si la page renvoie un code différent (404 pour page introuvable ou 503 service non disponible par exemple), le scénario se met en erreur en précisant le code obtenu.

Il se peut que la page n'existe plus tout simplement (produit retiré de la vente par exemple) auquel cas il faut mettre à jour le scénario pour qu'il utilise une page encore fonctionnelle.

S’il s'agit bien d'une erreur et que la page ne s'affiche pas correctement, il faut alors investiguer le cas.

### Impossible de résoudre l'hôte

Assez rare, cela indique qu'il n'a pas été possible de récupérer l'IP du site, ce qui est le plus souvent révélateur d'un problème au niveau du DNS qui est censé la fournir.

### Code MFA (TOTP) refusé

Cette erreur concerne les parcours qui se connectent avec une [variable TOTP](../configuration/user-journey/create-a-scenario.md#se-connecter-avec-un-code-mfa-totp) : le fournisseur d'identité a refusé le code saisi par la sonde, ou celui que vous avez saisi lors de l'inscription de l'application d'authentification.

| Cause | Explication | Que faire |
| --- | --- | --- |
| Code expiré pendant la saisie | Le code a peut-être expiré avant d'être validé par votre fournisseur. | À l'inscription : saisissez le code affiché par votre application dès qu'il apparaît. En exécution : la sonde attend le code suivant s'il reste moins de 10 s ; vérifiez l'horloge de la sonde (sondes internes). |
| Code déjà utilisé | Votre fournisseur n'accepte peut-être un même code qu'une fois. | Attendez le code suivant (30 ou 60 s) puis réessayez. |
| Clé mal copiée | La clé saisie ne correspond peut-être pas à celle de votre fournisseur. | Recopiez la clé complète depuis votre fournisseur dans le champ **Default value** de la variable (si la variable est déjà enregistrée, la nouvelle saisie remplace l'ancienne clé). Si votre fournisseur ne l'affiche plus, refaites l'inscription de l'application d'authentification pour obtenir une nouvelle clé. |
| Paramètres différents | Votre fournisseur utilise peut-être une autre longueur ou période. | Vérifiez les réglages affichés sous la variable : longueur (6 ou 8 chiffres) et durée de validité (30 ou 60 s). |

En exécution, un code refusé fait échouer l'étape qui suit la saisie du code (l'élément attendu après connexion est absent). Les mêmes causes s'appliquent, ainsi que l'horloge de la sonde (voir [Prérequis et limites](../configuration/user-journey/create-a-scenario.md#prérequis-et-limites)).

### Les conteneurs sans racine se ferment à la fin de la session utilisateur

Ce problème ne concerne que les [zones STM](../configuration/user-journey/stm-zones.md)

Tous les conteneurs se ferment dès que l'utilisateur se déconnecte.

Activez le mode « lingering » via loginctl pour éviter que les processus de l'utilisateur ne soient arrêtés à la fin de la session utilisateur.

```shell
loginctl enable-linger $UID
```