[![GitHub language count](https://img.shields.io/github/languages/count/imad-05/mern-doctor-search)](https://github.com/imad-05/mern-doctor-search)
[![GitHub repo size](https://img.shields.io/github/repo-size/imad-05/mern-doctor-search)](https://github.com/imad-05/mern-doctor-search)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# 🩺 Système de Recherche de Médecins - MERN Stack Doctor Search

> **Projet de Fin d'Année (PFA) | Filière : Ingénierie Digitale (ID)**
> Application web Full-Stack conçue pour offrir une interface de recherche efficace, permettant de trouver des médecins spécialistes sur la base de critères précis et multiples (Nom, Spécialité, Clinique, Adresse).


## 🖼️ Aperçu Visuel de l'Application

Visualisation de l'interface utilisateur finale et de l'affichage des résultats étendus.

| Interface de Recherche Principale | Affichage des Résultats Détaillés |
| :---: | :---: |
| ![Interface de Recherche Principale](https://i.suar.me/vpr3L/l) | ![Détails de la fiche du médecin](https://via.placeholder.com/450x300.png?text=Fiche+Docteur+Detailee) |


## ✨ Fonctionnalités Essentielles

* **Recherche Unifiée et Avancée :** Utilisation de requêtes MongoDB optimisées (`$or` avec `regex`) pour effectuer une recherche simultanée sur **5 champs différents** (Nom, Spécialité, Ville, Clinique, Adresse).
* **Structure de Données Étendue :** Stockage de détails cruciaux tels que le **Nom de la Clinique/Cabinet** et les **Horaires de Travail**, afin de fournir des informations complètes à l'utilisateur.
* **Technologie MERN Stack :** L'application est entièrement construite avec les technologies JavaScript modernes pour le frontend et le backend.
* **Design Professionnel :** Interface utilisateur propre et réactive (Responsive UI) grâce à **Tailwind CSS**.

## 🛠️ Technologies et Composants Clés

Ce projet est basé sur la pile MERN Stack :

| Composant | Technologie | Description |
| :--- | :--- | :--- |
| **Frontend** | **React.js** | Construction des composants interactifs de l'interface utilisateur. |
| **Styling** | **Tailwind CSS** | Utilisation d'un framework utilitaire pour un design rapide et responsive. |
| **Backend** | **Node.js / Express.js** | Création de l'API RESTful et gestion de la logique de recherche. |
| **Base de Données** | **MongoDB / Mongoose** | Stockage des données étendues des médecins avec modélisation Mongoose. |
| **DevOps** | **Git / GitHub** | Contrôle de version et synchronisation du code source. |



## 🚀 Comment Lancer le Projet Localement

Suivez ces étapes pour exécuter l'application sur votre machine locale.

### **Prérequis**

* **Node.js** (Version 16 ou supérieure)
* **Git**
* **Serveur MongoDB** fonctionnel (sur le port 27017 par défaut).

### **Étapes de Démarrage**

1.  **Cloner le Dépôt :**
    ```bash
    git clone [https://github.com/imad-05/mern-doctor-search.git](https://github.com/imad-05/mern-doctor-search.git)
    cd mern-doctor-search
    ```

2.  **Installer les Dépendances :**
    ```bash
    # Installation des paquets backend
    npm install
    # Installation des paquets frontend
    cd client
    npm install
    cd ..
    ```

3.  **Lancer le Serveur Backend :**
    ```bash
    # Utilise Nodemon pour le redémarrage automatique
    npm run dev 
    ```

4.  **Lancer le Frontend :**
    ```bash
    cd client
    npm start
    ```
    L'application s'ouvrira automatiquement dans votre navigateur à l'adresse : `http://localhost:3000`

    ## 📜 Licence et Contributions

Ce projet est sous licence MIT. Les contributions et améliorations sont les bienvenues.

* **Nom :** IMAD EDDINE BAKHALEK
* **Université :** ENSA Fès - IDIA
=======
# 🩺 نظام البحث عن الأطباء (MERN Stack Doctor Search)

مشروع بسيط ومُركّز يهدف إلى بناء نظام بحث فعال عن الأطباء باستخدام حزمة MERN (MongoDB, Express, React, Node.js). يوفر هذا النظام واجهة أمامية سريعة تسمح للمستخدمين بالبحث عن المتخصصين حسب الاسم، التخصص، المدينة، أو اسم المصحة/العيادة.

---

## 🚀 الميزات الرئيسية

* **حزمة MERN كاملة:** تطوير الواجهة الأمامية والخلفية باستخدام JavaScript الحديث.
* **تصميم جذاب:** استخدام Tailwind CSS لتوفير واجهة مستخدم حديثة ومستجيبة (Responsive UI).
* **بحث متقدم:** وظيفة بحث ديناميكية وغير حساسة لحالة الأحرف (Case-Insensitive) تتيح البحث في حقول متعددة (الاسم، التخصص، المدينة، المصحة، العنوان).
* **توسع البيانات:** تخزين تفاصيل كاملة عن الأطباء تشمل اسم المصحة، العنوان، وأوقات العمل.

---

## 🛠️ تقنيات المشروع

| الجانب | التقنية | الغرض |
| :--- | :--- | :--- |
| **الواجهة الأمامية** | React.js | بناء واجهة المستخدم. |
| **التصميم** | Tailwind CSS | تنسيق سريع وحديث. |
| **الخادم الخلفي** | Node.js / Express.js | معالجة الطلبات ومنطق الخادم. |
| **قاعدة البيانات** | MongoDB / Mongoose | تخزين بيانات الأطباء والتخصصات. |

---
