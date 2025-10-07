import React, { useState, useContext } from 'react';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useContext(ShopContext);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || null);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || null);
  const [notification, setNotification] = useState('');

  const handleAddToCart = () => {
    addToCart(product, 1, selectedColor, selectedSize);
    setNotification('✓ Ajouté au panier !');
    setTimeout(() => setNotification(''), 2000);
  };

  const needsOptions = product.colors.length > 0 || product.sizes.length > 0;

  return (
    <div className="group relative bg-white dark:bg-dark-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover-lift border border-gray-100 dark:border-dark-700">
      {notification && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl z-10 text-sm font-bold shadow-lg animate-slideUp">
          {notification}
        </div>
      )}
      
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 right-3 p-2.5 bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-all"
        >
          <Heart
            className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'}`}
          />
        </button>
        <div className="absolute top-3 left-3 bg-primary-600 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
          {product.category}
        </div>
        {product.stock < 10 && (
          <div className="absolute bottom-3 left-3 bg-red-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg animate-pulse">
            Plus que {product.stock} en stock !
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg mb-2 dark:text-white line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition">{product.name}</h3>
        
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">{product.price}€</span>
          <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-dark-700 px-3 py-1 rounded-full">Stock: {product.stock}</span>
        </div>

        {showOptions && needsOptions && (
          <div className="mb-4 space-y-3 animate-slideUp">
            {product.colors.length > 0 && (
              <div>
                <p className="text-sm font-semibold mb-2 dark:text-gray-300">Couleur:</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedColor === color
                          ? 'bg-primary-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {product.sizes.length > 0 && (
              <div>
                <p className="text-sm font-semibold mb-2 dark:text-gray-300">Taille:</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedSize === size
                          ? 'bg-primary-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <button
          onClick={() => {
            if (needsOptions && !showOptions) {
              setShowOptions(true);
            } else {
              handleAddToCart();
            }
          }}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
        >
          <ShoppingCart className="w-5 h-5" />
          {needsOptions && !showOptions ? 'Choisir les options' : 'Ajouter au panier'}
        </button>
      </div>
    </div>
  );
}
