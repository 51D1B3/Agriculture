# LabéMarché 🌾

**Marché numérique sans frais pour les producteurs agricoles de Labé, Guinée**

---

## 📋 Vue d'ensemble

LabéMarché est une plateforme e-commerce innovante conçue pour faciliter les échanges agricoles dans la région de Labé. Elle permet aux producteurs de vendre leurs produits directement aux acheteurs sans frais de commission, créant ainsi une économie locale plus équitable.

**Objectif**: Numériser le marché agricole de Labé tout en réduisant les intermédiaires et les coûts.

---

## ✨ Fonctionnalités Principales

### Pour les Acheteurs 🛍️
- ✅ Voir tous les produits disponibles dans la région
- ✅ Filtrer et rechercher des produits
- ✅ Consulter les détails et la localisation exacte (carte interactive)
- ✅ Ajouter des produits en favoris ❤️
- ✅ Consulter l'historique des transactions 📋
- ✅ Contacter les producteurs via appel, SMS ou WhatsApp
- ✅ Interface disponible en français 🇫🇷 et peul 🇬🇳
- ✅ Mode hors-ligne pour consulter les produits en cache

### Pour les Producteurs 🌱
- ✅ Créer et gérer son portefeuille de produits
- ✅ Télécharger des images de produits avec compression auto
- ✅ Définir la localisation précise (9 zones de Labé)
- ✅ Masquer son numéro de téléphone pour la sécurité
- ✅ Voir les demandes de clients
- ✅ Dashboard personnel avec statistiques
- ✅ Accès au même interface multilingue

### Sécurité & Accessibilité
- 🔐 Authentification JWT sécurisée
- 🔒 Masquage du numéro de téléphone (+224 622 *** 222)
- 📍 Géolocalisation avec OpenStreetMap (libre, pas Google)
- 🌐 Bilingue français/peul
- 📱 Design responsive mobile-first
- 💾 Sauvegarde hors-ligne automatique

---

## 🚀 Installation & Démarrage

### Prérequis
- Node.js v18+ 
- MongoDB 5.0+ (en local ou Atlas)
- npm ou yarn

### 1. Backend
```bash
cd backend
npm install
npm start
# Le serveur démarre sur http://localhost:5000
```

**Variables d'environnement** (créer `.env`):
```env
MONGODB_URI=mongodb://localhost:27017/labe-marche
JWT_SECRET=your_secret_key_here
PORT=5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm start
# L'app démarre sur http://localhost:3000
```

### 3. Build de Production
```bash
cd frontend
npm run build
# Crée un dossier `build/` optimisé (157 kB gzippé)
```

---

## 📁 Structure du Projet

```
LabéMarché/
├── backend/                    # API Node.js + Express
│   ├── controllers/            # Logique métier (auth, produits, avis)
│   ├── models/                 # Schémas Mongoose (User, Product, Review)
│   ├── routes/                 # Endpoints API
│   ├── middleware/             # Authentification JWT
│   ├── config/                 # Configuration BD
│   └── server.js               # Point d'entrée serveur
│
└── frontend/                   # React SPA
    ├── src/
    │   ├── components/         # Navbar, ProductCard, Cart, MapComponent
    │   ├── pages/              # Home, MarketPlace, ProductDetail, Register, etc.
    │   ├── services/           # API client, offline storage
    │   ├── context/            # AuthContext, CartContext, LanguageContext
    │   ├── utils/              # Utilitaires (phone, images, geography)
    │   ├── i18n/               # Traductions FR/Peul
    │   └── App.js              # Routeur principal
    └── public/                 # Assets statiques
```

---

## 🛠️ Technologies Utilisées

| Composant | Technologie | Version |
|-----------|------------|---------|
| **Frontend** | React | 19.2.6 |
| **Routage** | React Router | 7.15.0 |
| **HTTP** | Axios | 1.16.0 |
| **Cartes** | Leaflet | 1.9.4 |
| **Backend** | Express.js | 5.2.1 |
| **Base données** | MongoDB + Mongoose | 9.6.2 |
| **Auth** | JWT (jsonwebtoken) | 9.x |
| **Offline** | IndexedDB (navigateur) | Native |
| **Styles** | CSS3 + Variables CSS | Custom |
| **Images** | Canvas API | Native |

---

## 👥 Rôles Utilisateurs

### 1. Acheteur 🛍️
- Inscription: Email, mot de passe, localisation
- Accès: `/marketplace` - voir tous les produits
- Actions: Favoris, historique, recherche
- Contact: Via appel/SMS/WhatsApp

### 2. Producteur 🌱
- Inscription: Email, mot de passe, localisation, téléphone
- Accès: `/dashboard` - gérer ses produits
- Actions: Ajouter/modifier/supprimer produits, uploads images
- Sécurité: Numéro masqué automatiquement

### 3. Visiteur (Non-authentifié)
- Accès: `/marketplace-preview` - aperçu de 6 produits
- Produits affichés en gris (non cliquables)
- CTA: "Créer un compte pour voir tous les produits"
- Redirection automatique vers Register

---

## 🌍 Zones Couvertes

LabéMarché couvre les 9 zones principales de Labé:
- Labé Centre
- Mambia
- Sanguéya
- Coléah
- Lélouma
- Loucéah
- Tougué
- Ditinn
- Mali

Chaque zone a des coordonnées GPS précises pour l'affichage sur carte.

---

## 🔐 Sécurité

- **JWT**: Tokens stockés en localStorage, attachés automatiquement aux requêtes
- **Passwords**: Hash bcrypt côté serveur
- **Phone masking**: Affichage sécurisé "+224 622 *** 222"
- **CORS**: Configuré pour éviter les requêtes non-autorisées
- **Validation**: Côté serveur et client

---

## 📊 Fonctionnalités Avancées

### Historique des Transactions 📋
- Suivi automatique des achats/ventes
- Filtrage par type (achat/vente)
- Suppression individuelle ou nettoyage complet
- Sauvegarde locale en localStorage

### Favoris ❤️
- Ajouter/retirer des produits favoris
- Compteur badge dans la navbar
- Accès rapide via panel dédié
- Persistence locale

### Mode Hors-ligne 📵
- Sauvegarde automatique des produits dans IndexedDB
- Consultation possible sans connexion
- Synchronisation au retour en ligne
- Cache intelligent avec TTL

### Compression d'Images 🖼️
- Compression automatique (qualité 70%)
- Réduction de taille (max 1200px)
- Création de miniatures (150px)
- Conversion en base64 pour stockage

### Traductions 🌐
- Interface 100% multilingue
- Français et Peul
- Changement de langue en temps réel
- Persistence du choix en localStorage

---

## 📞 Support & Contact

Pour les questions ou demandes d'amélioration:
- 📧 Email: support@labe-marche.gn
- 📱 WhatsApp: +224 622 XX XX XX
- 🗺️ Région: Labé, Guinée

---

## 📄 Licence

Ce projet est développé pour le **Hackathon Labé 2026** - Numérique & Développement Local.

---

**Version**: 1.0.0  
**Dernière mise à jour**: Mai 2026  
**Statut**: 🟢 Production-ready
