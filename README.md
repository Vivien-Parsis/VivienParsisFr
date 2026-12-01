# VivienParsisFr

[![Deploy Front to VPS](https://github.com/Vivien-Parsis/VivienParsisFr/actions/workflows/deploy.yml/badge.svg)](https://github.com/Vivien-Parsis/VivienParsisFr/actions/workflows/deploy.yml)
[![Node.js CI](https://github.com/Vivien-Parsis/VivienParsisFr/actions/workflows/ci.yml/badge.svg)](https://github.com/Vivien-Parsis/VivienParsisFr/actions/workflows/ci.yml)

Site web personnel et portfolio de Vivien Parsis, développeur web.

## Fonctionnalités

- **Accueil** : Présentation et liens vers les réseaux (GitHub, LinkedIn) et sections du site.
- **Projets** (`/projet`) : Présentation des projets réalisés et liens vers les démos / dépôts GitHub.
- **Voyages en train** (`/train` et `/train/city`) : Carte interactive retraçant les trajets en train et en voiture, statistiques de distance et galeries photos par destination.

## Technologies utilisées

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Leaflet](https://leafletjs.com/) & [React Leaflet](https://react-leaflet.js.org/)
- [Ant Design](https://ant.design/)

## Installation et lancement en local

### Prérequis

- [Node.js](https://nodejs.org/) (v18+ recommandé)
- npm

### Commandes

```bash
# Cloner le dépôt
git clone https://github.com/Vivien-Parsis/VivienParsisFr.git
cd VivienParsisFr

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

### Autres scripts

```bash
# Construire le projet pour la production
npm run build

# Prévisualiser le build de production
npm run preview
```
