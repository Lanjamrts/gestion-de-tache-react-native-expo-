# Gestion de Tâches - Application Mobile React Native + Backend Node.js

Application de gestion de tâches complète avec React Native (Expo) et backend Node.js/Express/MongoDB.

## Prérequis

- **Node.js** v18+
- **MongoDB** en local sur Kali
- **Expo Go** installé sur votre smartphone Android
- Téléphone et Kali sur le **même réseau Wi-Fi**

## Structure du projet

```
gestion-de-tache/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── screens/
│   │   │   ├── TaskListScreen.js
│   │   │   └── TaskFormScreen.js
│   │   ├── components/
│   │   │   ├── TaskCard.js
│   │   │   └── ThemeToggle.js
│   │   ├── context/
│   │   │   ├── TaskContext.js
│   │   │   └── ThemeContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── theme/
│   │   │   └── colors.js
│   │   └── navigation/
│   │       └── AppNavigator.js
│   ├── App.js
│   ├── app.json
│   ├── babel.config.js
│   └── package.json
└── README.md
```

## 1. Configuration de MongoDB

```bash
# Démarrer MongoDB
sudo systemctl start mongod
# ou
mongod

# Vérifier que MongoDB tourne
sudo systemctl status mongod
```

## 2. Backend

```bash
cd backend
npm install
npm run dev
```

Le serveur démarre sur **http://0.0.0.0:5000** et se connecte à MongoDB.

## 3. Frontend

### 3.1 Configurer l'IP du backend

Récupérez l'IP locale de votre machine Kali :

```bash
ip a
# ou
ifconfig
```

Recherchez l'adresse sous votre interface réseau active (ex: `192.168.1.xxx`).

Modifiez l'URL dans `frontend/src/services/api.js` :

```js
const getBaseURL = () => {
  return 'http://192.168.1.100:5000'; // ← Remplacez par votre IP Kali
};
```

### 3.2 Lancer l'application

```bash
cd frontend
npm install
npx expo start
```

Scannez le QR code avec l'application **Expo Go** sur votre smartphone Android.

## 4. Fonctionnalités

- ✅ Liste des tâches triées par date/heure
- ✅ Création, modification, suppression de tâches
- ✅ Priorités (Haute, Moyenne, Basse) avec pastilles de couleur
- ✅ Basculement de l'état completed
- ✅ Thème sombre / clair avec animation fluide
- ✅ Animations (apparition des éléments, transitions d'écran)
- ✅ Mode hors ligne : message élégant si le backend est injoignable
- ✅ Design professionnel avec React Native Reanimated & Gesture Handler

## 5. API REST

| Méthode | Route           | Description              |
|---------|-----------------|--------------------------|
| GET     | `/tasks`        | Récupérer toutes les tâches |
| POST    | `/tasks`        | Créer une tâche          |
| PUT     | `/tasks/:id`    | Mettre à jour une tâche  |
| DELETE  | `/tasks/:id`    | Supprimer une tâche      |
