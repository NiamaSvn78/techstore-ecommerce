import React, { useState, useRef } from 'react';
import { ShopProvider } from './context/ShopContext';
import Header from './components/layout/Header';
import Features from './components/Features';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import Checkout from './components/Checkout';
import Account from './components/Account';
import Footer from './components/layout/Footer';
import { products, categories } from './data/products';
import { Filter, ChevronDown } from 'lucide-react';

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [infoModal, setInfoModal] = useState({ open: false, title: '', content: '' });
  
  // Refs pour la navigation
  const productsRef = useRef(null);
  const footerRef = useRef(null);

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  // Fonction de navigation
  const handleNavigate = (section) => {
    switch (section) {
      case 'home':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'products':
        if (productsRef.current) {
          productsRef.current.scrollIntoView({ behavior: 'smooth' });
        }
        break;
      case 'new':
        // Filtrer pour les nouveaux produits (exemple: produits avec ID > 10)
        setSelectedCategory('Tous');
        setSearchQuery('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'contact':
        if (footerRef.current) {
          footerRef.current.scrollIntoView({ behavior: 'smooth' });
        }
        break;
      default:
        break;
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openInfoModal = (title, content) => {
    setInfoModal({ open: true, title, content });
  };

  const closeInfoModal = () => {
    setInfoModal({ open: false, title: '', content: '' });
  };

  const filteredProducts = products
    .filter(p => selectedCategory === 'Tous' || p.category === selectedCategory)
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return b.reviews - a.reviews;
      }
    });

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header
        onCartClick={() => setCartOpen(true)}
        onWishlistClick={() => setWishlistOpen(true)}
        onAccountClick={() => setAccountOpen(true)}
        onSearch={setSearchQuery}
        onNavigate={scrollToSection}
        onInfoModal={openInfoModal}
      />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Banner Ultra Moderne */}
        <div id="hero" className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl">
          {/* Image de fond */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1920&q=80" 
              alt="Tech setup" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>
          </div>

          {/* Effets visuels modernes */}
          <div className="absolute top-0 right-0 w-1/2 h-full">
            <div className="absolute top-10 right-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-10 right-32 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-float"></div>
          </div>

          {/* Contenu */}
          <div className="relative z-10 p-8 md:p-16 lg:p-20">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 backdrop-blur-sm border border-primary-500/30 px-4 py-2 rounded-full mb-6 animate-slideUp">
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-primary-300">Offres limitées</span>
              </div>

              {/* Titre principal */}
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 animate-slideUp text-white" style={{animationDelay: '0.1s'}}>
                Les meilleures
                <br />
                <span className="bg-gradient-to-r from-primary-400 via-secondary-400 to-pink-400 bg-clip-text text-transparent">
                  offres tech
                </span>
              </h2>

              {/* Sous-titre */}
              <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-slideUp" style={{animationDelay: '0.2s'}}>
                Jusqu'à{' '}
                <span className="inline-flex items-center">
                  <span className="text-5xl md:text-6xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mx-2">
                    -50%
                  </span>
                </span>
                <br />
                sur une sélection de produits premium
              </p>

              {/* Caractéristiques */}
              <div className="flex flex-wrap gap-4 mb-8 animate-slideUp" style={{animationDelay: '0.3s'}}>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium text-white">Livraison gratuite</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium text-white">Retour sous 30 jours</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium text-white">Paiement sécurisé</span>
                </div>
              </div>

              {/* Boutons CTA */}
              <div className="flex flex-wrap gap-4 animate-slideUp" style={{animationDelay: '0.4s'}}>
                <button className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white rounded-xl font-bold text-lg shadow-2xl hover:shadow-glow transition-all transform hover:scale-105 flex items-center gap-2">
                  Découvrir les offres
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-xl font-bold text-lg border-2 border-white/30 hover:border-white/50 transition-all">
                  Nouveautés
                </button>
              </div>

              {/* Compteur promo */}
              <div className="mt-8 inline-flex items-center gap-3 bg-red-500/20 backdrop-blur-sm border border-red-500/30 px-5 py-3 rounded-xl animate-pulse">
                <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-semibold text-red-300">Offre limitée : se termine dans 2j 14h 32m</span>
              </div>
            </div>
          </div>

          {/* Décorations */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-pink-500"></div>
        </div>

        <Features />

        {/* Filters Section */}
        <div ref={productsRef} className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Nos produits <span className="text-gray-500 dark:text-gray-400 text-2xl">({filteredProducts.length})</span>
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-5 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white transition-all font-medium shadow-sm hover:shadow-md"
              >
                <Filter className="w-5 h-5" />
                Filtres
              </button>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-5 py-3 pr-10 border-2 border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 dark:text-white cursor-pointer font-medium shadow-sm hover:shadow-md transition-all"
                >
                  <option value="popular">Plus populaire</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="rating">Mieux notés</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none dark:text-white" />
              </div>
            </div>
          </div>

          {showFilters && (
            <div className="glass p-6 rounded-2xl shadow-2xl mb-6 animate-slideUp border border-gray-100 dark:border-gray-700">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Category Filter */}
                <div>
                  <h3 className="font-bold mb-3 dark:text-white text-lg">Catégorie</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all font-medium ${
                          selectedCategory === cat
                            ? 'bg-primary-600 text-white shadow-lg'
                            : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <h3 className="font-bold mb-3 dark:text-white text-lg">
                    Prix: <span className="text-blue-600 dark:text-blue-400">{priceRange[0]}€ - {priceRange[1]}€</span>
                  </h3>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-blue-600"
                  />
                  <div className="flex justify-between mt-2 text-sm text-gray-600 dark:text-gray-400">
                    <span>0€</span>
                    <span>500€</span>
                  </div>
                </div>

                {/* Stock Filter */}
                <div>
                  <h3 className="font-bold mb-3 dark:text-white text-lg">Disponibilité</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 dark:text-gray-300 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition">
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded accent-blue-600" />
                      <span className="font-medium">En stock</span>
                    </label>
                    <label className="flex items-center gap-3 dark:text-gray-300 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition">
                      <input type="checkbox" className="w-5 h-5 rounded accent-blue-600" />
                      <span className="font-medium">Stock limité</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Category Pills */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-md ${
                  selectedCategory === cat
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div id="products" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Aucun produit trouvé
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Essayez de modifier vos critères de recherche
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Tous');
                setPriceRange([0, 500]);
                setSearchQuery('');
              }}
              className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </main>

      <Footer 
        ref={footerRef}
        onCategoryClick={setSelectedCategory}
        onCartOpen={() => setCartOpen(true)}
        onWishlistOpen={() => setWishlistOpen(true)}
        onAccountClick={() => setAccountOpen(true)}
      />

      {/* Modals */}
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={handleCheckout}
      />
      <Wishlist
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
      />
      <Checkout
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
      <Account
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
      />
      
      {/* Info Modal */}
      {infoModal.open && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={closeInfoModal} />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {infoModal.title}
                </h2>
                <button
                  onClick={closeInfoModal}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                >
                  <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-6">
                <div className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                  {infoModal.content}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}

export default App;
