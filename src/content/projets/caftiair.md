---
titre: CaftiAIR
date: 2022-11-01
couverture: ./caftiair/couverture.png
---

Ajout d'un ESP8266 à une cafetière pour l'automatiser et la contrôler à distance. Le code est sur [GitHub](https://github.com/marcfusch/caftiair).

Il a d'abord fallu retracer les pistes des boutons pour savoir où souder les fils. Une fois les fils soudés, on peut y relier des transistors NPN (dans mon cas des BC547B) précédés d'une résistance de 4,7 kΩ, en faisant bien attention de tout relier à la masse. Le logiciel peut alors être testé.

![Cafetière ouverte, fils soudés sur la carte des boutons](./caftiair/1.jpg)
<video src="/video/caftiair.mp4" width="360" height="640" autoplay muted loop playsinline controls></video>

Une fois le logiciel opérationnel, on réalise le montage suivant.

![Schéma du montage entre le NodeMCU et les boutons](./caftiair/montage.png)

Après avoir testé le système, il ne reste plus qu'à tout faire rentrer. Il faut ajouter un transformateur AC vers 5 V DC (un chargeur de téléphone et un court câble micro USB font l'affaire). Une fois les câbles qui alimentent le transformateur soudés, on ajoute de la mousse et du scotch électrique pour faire tenir les composants et limiter les vibrations pendant la préparation d'un café.

![Électronique installée dans la cafetière, vue 1](./caftiair/2.jpg)
![Électronique installée dans la cafetière, vue 2](./caftiair/3.jpg)
![Électronique installée dans la cafetière, vue 3](./caftiair/4.jpg)

Il est maintenant possible de faire du café à distance. On pourrait connecter le NodeMCU à un appareil sous Home Assistant pour aller plus loin, par exemple pour lancer un café le matin au réveil.
