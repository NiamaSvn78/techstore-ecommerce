import React, { useContext } from 'react';
import { X, Heart, ShoppingCart } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export default function Wishlist({ isOpen, onClose }) {
  const { wishlist, toggleWishlist, addToCart } = useContext(ShopContext);

  if (!isOpen) return null;

  const handleAddToCart = (product) => {
    addToCart(product, 1, product.colors[0], product.sizes[0]);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl transform transition-transform">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b dark:border-gray-800">
            <h2 className="text-2xl font-bold dark:text-white flex items-center gap-2">
              <Heart className="w-6 h-6 text-red-500" />
              Mes favoris ({wishlist.length})
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
              <X className="w-6 h-6 dark:text-gray-300" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {wishlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
                <Heart className="w-16 h-16 mb-4 opacity-50" />
                <p className="text-lg">Aucun favori pour le moment</p>
              </div>
            ) : (
              <div className="space-y-4">
                {wishlist.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h3 className="font-semibold dark:text-white mb-1">{item.name}</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-bold text-lg mb-2">{item.price}€</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          Ajouter
                        </button>
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="px-3 py-1.5 bg-red-100 hover:bg-red-200 dark:bg-red-900 dark:hover:bg-red-800 text-red-600 dark:text-red-300 rounded-lg text-sm transition"
                        >
                          Retirer
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
