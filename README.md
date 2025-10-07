# 🛍️ TechStore - E-Commerce React Application

Application e-commerce moderne et complète développée avec React, Vite et Tailwind CSS. TechStore offre une expérience utilisateur premium avec un design moderne, des animations fluides et une gestion d'état avancée.

![TechStore Banner](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop)

## ✨ Fonctionnalités Principales

### 🛒 Gestion du Panier
- **Ajout au panier** avec sélection de couleur et taille
- **Modification des quantités** en temps réel
- **Sidebar panier** avec aperçu rapide
- **Persistance** dans le localStorage
- **Calcul automatique** du total

### ❤️ Liste de Souhaits
- **Ajout/retrait** de produits favoris
- **Sidebar wishlist** dédiée
- **Badge de comptage** dans le header
- **Persistance** des favoris

### 🔍 Recherche et Filtres
- **Barre de recherche** intelligente
- **Filtrage par catégorie** (Audio, Gaming, Montres, Accessoires)
- **Tri des produits** (popularité, prix, notation)
- **Filtre de prix** avec slider interactif
- **Pills de navigation** rapide

### 🎨 Interface Utilisateur
- **Design moderne** avec dégradés et animations
- **Mode sombre** complet avec toggle
- **Glassmorphism** et effets visuels premium
- **Animations CSS** personnalisées (fadeIn, slideUp, float, shimmer)
- **Scrollbar personnalisé** adapté au thème
- **Responsive design** (mobile, tablet, desktop)

### 🛍️ Processus d'Achat
- **Checkout en 3 étapes** :
  1. Informations de livraison
  2. Informations de paiement
  3. Récapitulatif de commande
- **Modal moderne** avec indicateur de progression
- **Validation de formulaire**
- **Confirmation de commande** animée

### 👤 Compte Utilisateur
- **Sidebar compte** avec 4 onglets :
  - 📋 Profil (informations personnelles)
  - 📦 Commandes (historique)
  - ❤️ Favoris
  - ⚙️ Paramètres
- **Gestion des préférences**
- **Interface intuitive**

### 📦 Catalogue Produits
- **10 produits** avec données riches :
  - Images haute qualité (Unsplash)
  - Ratings et reviews
  - Stock disponible
  - Multiple couleurs/tailles
  - Descriptions détaillées
- **ProductCard** interactives avec hover effects
- **Badges de stock** ("Plus que X en stock!")
- **Alertes visuelles** pour stock limité

## 🚀 Technologies Utilisées

### Frontend
- **React 18** - Library UI
- **Vite** - Build tool ultra-rapide
- **React Router DOM** - Navigation
- **Context API** - Gestion d'état globale

### Styling
- **Tailwind CSS 3** - Framework CSS utility-first
- **PostCSS** - Transformations CSS
- **Autoprefixer** - Compatibilité navigateurs
- **Custom CSS** - Animations et effets personnalisés

### Icons & Assets
- **Lucide React** - Bibliothèque d'icônes moderne
- **Unsplash** - Images produits haute qualité

### Stockage
- **LocalStorage** - Persistance panier, wishlist et thème

## 📁 Structure du Projet

```
techstore/
├── public/                 # Fichiers publics
├── src/
│   ├── components/         # Composants réutilisables
│   │   ├── layout/        # Header, Footer
│   │   ├── Account.jsx    # Modal compte utilisateur
│   │   ├── Cart.jsx       # Sidebar panier
│   │   ├── Checkout.jsx   # Modal checkout
│   │   ├── Features.jsx   # Section caractéristiques
│   │   ├── ProductCard.jsx # Carte produit
│   │   └── Wishlist.jsx   # Sidebar favoris
│   ├── context/           # Context API
│   │   └── ShopContext.jsx # État global (cart, wishlist, dark mode)
│   ├── data/              # Données
│   │   └── products.js    # Catalogue produits
│   ├── pages/             # Pages (anciennes, non utilisées)
│   ├── App.jsx            # Composant principal
│   ├── main.jsx           # Point d'entrée React
│   └── index.css          # Styles globaux + animations
├── index.html             # Template HTML
├── package.json           # Dépendances
├── postcss.config.js      # Configuration PostCSS
├── tailwind.config.js     # Configuration Tailwind
└── vite.config.js         # Configuration Vite
```

## 🎨 Système de Design

### Palette de Couleurs

#### Primary (Bleu Ciel)
```css
50:  #f0f9ff  |  100: #e0f2fe  |  200: #bae6fd
300: #7dd3fc  |  400: #38bdf8  |  500: #0ea5e9
600: #0284c7  |  700: #0369a1  |  800: #075985
900: #0c4a6e
```

#### Secondary (Violet)
```css
50:  #faf5ff  |  100: #f3e8ff  |  200: #e9d5ff
300: #d8b4fe  |  400: #c084fc  |  500: #a855f7
600: #9333ea  |  700: #7e22ce  |  800: #6b21a8
900: #581c87
```

### Animations Personnalisées
- **fadeIn** (0.3s) - Apparition progressive
- **slideUp** (0.4s) - Montée depuis le bas
- **float** (6s infinite) - Flottement vertical
- **pulse-slow** (3s infinite) - Pulsation lente
- **shimmer** (2s infinite) - Effet de chargement

### Effets Visuels
- **glass** - Glassmorphism avec backdrop-filter
- **gradient-text** - Texte avec dégradé
- **hover-lift** - Élévation au survol
- **shadow-glow** - Ombre lumineuse bleue

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+ et npm/yarn

### Installation

```bash
# Cloner le repository
git clone https://github.com/votre-username/techstore.git
cd techstore

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

### Scripts Disponibles

```bash
# Développement (port 5173)
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview

# Linter (si configuré)
npm run lint
```

### Accès à l'Application
- **Local**: http://localhost:5173/
- **Build**: `/dist`

## 🎯 Utilisation

### Gestion du Panier
```javascript
// Ajouter un produit
addToCart(product, quantity, color, size)

// Modifier la quantité
updateQuantity(id, newQuantity, color, size)

// Supprimer un article
removeFromCart(id, color, size)

// Vider le panier
clearCart()
```

### Gestion de la Wishlist
```javascript
// Ajouter/retirer un favori
toggleWishlist(product)

// Vérifier si produit en favoris
isInWishlist(productId)
```

### Mode Sombre
```javascript
// Toggle dark mode
setDarkMode(true/false)

// Persiste automatiquement dans localStorage
```

## 📦 Composants Principaux

### ShopContext
Contexte global qui gère :
- État du panier (cart)
- Liste de souhaits (wishlist)
- Mode sombre (darkMode)
- Fonctions CRUD pour cart et wishlist
- Calculs (cartTotal, cartCount)

### ProductCard
Composant carte produit avec :
- Image responsive
- Rating avec étoiles
- Sélection couleur/taille
- Bouton wishlist
- Badge catégorie
- Alerte stock limité
- Animation "Ajouté au panier"

### Cart (Sidebar)
Panier latéral avec :
- Liste des articles
- Contrôles quantité (+/-)
- Suppression d'articles
- Total calculé
- Bouton checkout

### Checkout (Modal)
Processus de paiement en 3 étapes :
- Formulaire livraison
- Formulaire paiement
- Récapitulatif commande
- Confirmation animée

## 🎨 Classes Utilitaires Personnalisées

### Animations
```jsx
<div className="animate-fadeIn">...</div>
<div className="animate-slideUp">...</div>
<div className="animate-float">...</div>
<div className="animate-shimmer">...</div>
```

### Effets
```jsx
<div className="glass">...</div>
<h1 className="gradient-text">...</h1>
<div className="hover-lift shadow-glow">...</div>
```

### Dégradés
```jsx
<div className="bg-gradient-to-r from-primary-500 to-secondary-500">...</div>
<div className="bg-gradient-radial from-blue-500 to-transparent">...</div>
<div className="bg-tech-pattern">...</div>
```

## 🌙 Dark Mode

Le mode sombre est géré automatiquement :
- Toggle dans le header (icône soleil/lune)
- Persistance dans localStorage
- Classes dark: dans Tailwind CSS
- Support complet sur tous les composants

## 📱 Responsive Design

### Breakpoints Tailwind
- **sm**: 640px - Mobile landscape
- **md**: 768px - Tablet
- **lg**: 1024px - Desktop
- **xl**: 1280px - Large desktop

### Grid Responsive
- Mobile: 1 colonne
- Tablet: 2 colonnes
- Desktop: 3-4 colonnes

## 🔧 Configuration

### Tailwind Config
Voir `tailwind.config.js` pour :
- Palette de couleurs étendue
- Animations personnalisées
- Backgrounds patterns
- Box shadows glow

### Vite Config
Configuration optimisée pour :
- Hot Module Replacement (HMR)
- Fast Refresh React
- Build optimisé

## 📈 Performance

### Optimisations
- ✅ Lazy loading potentiel
- ✅ Code splitting avec React Router
- ✅ CSS optimisé avec Tailwind purge
- ✅ Build Vite ultra-rapide
- ✅ LocalStorage pour cache

### Bundle Size
- React + React DOM: ~140KB
- Tailwind CSS: ~10KB (purged)
- Total: ~150-200KB (gzipped)

## 🐛 Problèmes Connus

Aucun problème majeur connu actuellement.

## 🔮 Améliorations Futures

### Features
- [ ] Page de détails produit
- [ ] Système d'authentification
- [ ] Backend API REST/GraphQL
- [ ] Base de données produits
- [ ] Paiement réel (Stripe)
- [ ] Suivi de commande
- [ ] Système de reviews
- [ ] Comparateur de produits
- [ ] Filtres avancés
- [ ] Recherche avec suggestions

### Technique
- [ ] Tests unitaires (Jest/Vitest)
- [ ] Tests E2E (Cypress/Playwright)
- [ ] PWA (Service Workers)
- [ ] SEO optimization
- [ ] Analytics (Google Analytics)
- [ ] Error boundary
- [ ] Loading states
- [ ] Skeleton screens

## 👥 Contribution

Les contributions sont les bienvenues !

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👤 Auteur

**Votre Nom**
- GitHub: [@votre-username](https://github.com/votre-username)
- Email: votre.email@example.com

## 🙏 Remerciements

- [React](https://react.dev/) - Library UI
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Lucide](https://lucide.dev/) - Icônes
- [Unsplash](https://unsplash.com/) - Images produits

---

**⭐ Si vous aimez ce projet, n'hésitez pas à lui donner une étoile !**

*Fait avec ❤️ et React*
