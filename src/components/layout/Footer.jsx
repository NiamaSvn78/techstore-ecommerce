import React, { forwardRef } from 'react';
import { Smartphone, Mail, Phone, MapPin } from 'lucide-react';

const Footer = forwardRef(({ onCategoryClick, onCartOpen, onWishlistOpen, onAccountClick }, ref) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer ref={ref} className="bg-gray-900 dark:bg-gray-950 text-gray-300 dark:text-gray-400 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 text-primary-400 dark:text-primary-300 mb-4">
              <Smartphone className="w-8 h-8" />
              <span className="text-2xl font-bold">TechStore</span>
            </div>
            <p className="text-sm">
              Votre destination pour les dernières technologies et gadgets high-tech.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white dark:text-gray-200 mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Produits
                </button>
              </li>
              <li>
                <button 
                  onClick={onCartOpen}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Panier
                </button>
              </li>
              <li>
                <button 
                  onClick={onWishlistOpen}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Favoris
                </button>
              </li>
              <li>
                <button 
                  onClick={onAccountClick}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Mon Compte
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-white dark:text-gray-200 mb-4">Catégories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => onCategoryClick('Audio')}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Audio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onCategoryClick('Gaming')}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Gaming
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onCategoryClick('Montres')}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Montres
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onCategoryClick('Accessoires')}
                  className="hover:text-primary-400 transition cursor-pointer"
                >
                  Accessoires
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white dark:text-gray-200 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contact@techstore.fr</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Paris, France</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 dark:border-gray-900 mt-8 pt-8 text-center text-sm">
          <p>&copy; {currentYear} TechStore. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;

