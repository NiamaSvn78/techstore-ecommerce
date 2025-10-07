import React, { useState, useContext } from 'react';
import { ShoppingCart, Heart, Search, User, Menu, X, Sun, Moon } from 'lucide-react';
import { ShopContext } from '../../context/ShopContext';

export default function Header({ onCartClick, onWishlistClick, onAccountClick, onSearch, onNavigate, onInfoModal }) {
  const { cartCount, wishlist, darkMode, setDarkMode } = useContext(ShopContext);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-dark-900/80 backdrop-blur-lg shadow-lg transition-colors border-b border-gray-200/50 dark:border-dark-700/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-primary-600 dark:text-primary-400 cursor-pointer hover:scale-105 transition-transform">
              TechStore
            </h1>
            <nav className="hidden md:flex gap-6">
              <button onClick={() => onNavigate('hero')} className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition font-medium">Accueil</button>
              <button onClick={() => onNavigate('products')} className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition font-medium">Produits</button>
              <button onClick={() => onNavigate('products')} className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition font-medium">Nouveautés</button>
              <button onClick={() => onInfoModal('Contact', 'Email: contact@techstore.com\nTéléphone: +33 1 23 45 67 89\nAdresse: 123 Avenue Tech, 75001 Paris, France\n\nHoraires:\nLundi - Vendredi: 9h - 18h\nSamedi: 10h - 17h\nDimanche: Fermé')} className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition font-medium">Contact</button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {searchOpen && (
              <form onSubmit={handleSearch} className="hidden md:block">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher..."
                  className="px-4 py-2 border border-gray-300 dark:border-dark-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-dark-800 dark:text-white transition-all"
                  autoFocus
                />
              </form>
            )}
            <button 
              onClick={() => setSearchOpen(!searchOpen)} 
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all hover:scale-110"
            >
              <Search className="w-5 h-5 dark:text-gray-300" />
            </button>
            <button 
              onClick={() => setDarkMode(!darkMode)} 
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all hover:scale-110"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-700" />}
            </button>
            <button 
              onClick={onAccountClick} 
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all hover:scale-110"
            >
              <User className="w-5 h-5 dark:text-gray-300" />
            </button>
            <button 
              onClick={onWishlistClick} 
              className="relative p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all hover:scale-110"
            >
              <Heart className="w-5 h-5 dark:text-gray-300" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button 
              onClick={onCartClick} 
              className="relative p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl transition-all hover:scale-110"
            >
              <ShoppingCart className="w-5 h-5 dark:text-gray-300" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setMobileMenu(!mobileMenu)} 
              className="md:hidden p-2"
            >
              {mobileMenu ? <X className="w-6 h-6 dark:text-gray-300" /> : <Menu className="w-6 h-6 dark:text-gray-300" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenu && (
        <div className="md:hidden border-t dark:border-dark-800 animate-slideUp">
          <nav className="flex flex-col p-4 gap-2">
            <button onClick={() => { onNavigate('hero'); setMobileMenu(false); }} className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-lg dark:text-gray-300 transition text-left">Accueil</button>
            <button onClick={() => { onNavigate('products'); setMobileMenu(false); }} className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-lg dark:text-gray-300 transition text-left">Produits</button>
            <button onClick={() => { onNavigate('products'); setMobileMenu(false); }} className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-lg dark:text-gray-300 transition text-left">Nouveautés</button>
            <button onClick={() => { onInfoModal('Contact', 'Email: contact@techstore.com\nTéléphone: +33 1 23 45 67 89\nAdresse: 123 Avenue Tech, 75001 Paris, France\n\nHoraires:\nLundi - Vendredi: 9h - 18h\nSamedi: 10h - 17h\nDimanche: Fermé'); setMobileMenu(false); }} className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-lg dark:text-gray-300 transition text-left">Contact</button>
          </nav>
        </div>
      )}
    </header>
  );
}