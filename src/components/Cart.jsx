import React, { useContext } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export default function Cart({ isOpen, onClose, onCheckout }) {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useContext(ShopContext);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-dark-900 shadow-2xl transform transition-transform animate-slideUp">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b dark:border-dark-800 bg-primary-50 dark:bg-dark-800">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              Panier ({cartCount})
            </h2>
            <button onClick={onClose} className="p-2.5 hover:bg-white dark:hover:bg-dark-700 rounded-xl transition-all hover:scale-110">
              <X className="w-6 h-6 dark:text-gray-300" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
                <ShoppingBag className="w-16 h-16 mb-4 opacity-30" />
                <p className="text-lg font-medium">Votre panier est vide</p>
                <p className="text-sm mt-2">Ajoutez des produits pour commencer !</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}-${index}`} className="flex gap-4 bg-gray-50 dark:bg-dark-800 p-4 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-dark-700">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl shadow-sm" />
                    <div className="flex-1">
                      <h3 className="font-bold dark:text-white mb-1 line-clamp-1">{item.name}</h3>
                      {item.selectedColor && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-dark-700 inline-block px-2 py-0.5 rounded-md mr-1">
                          {item.selectedColor}
                        </p>
                      )}
                      {item.selectedSize && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-dark-700 inline-block px-2 py-0.5 rounded-md">
                          {item.selectedSize}
                        </p>
                      )}
                      <p className="text-primary-600 dark:text-primary-400 font-bold text-lg mt-1">{item.price}€</p>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                          className="p-1.5 hover:bg-white dark:hover:bg-dark-600 rounded-lg transition-all hover:scale-110"
                        >
                          <Minus className="w-4 h-4 dark:text-gray-300" />
                        </button>
                        <span className="font-bold dark:text-white min-w-[2rem] text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                          className="p-1.5 hover:bg-white dark:hover:bg-dark-600 rounded-lg transition-all hover:scale-110"
                        >
                          <Plus className="w-4 h-4 dark:text-gray-300" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id, item.selectedColor, item.selectedSize)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-xl h-fit transition-all hover:scale-110"
                    >
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t dark:border-dark-800 p-6 space-y-4 bg-gray-50 dark:bg-dark-800">
              <div className="flex justify-between text-xl font-bold">
                <span className="dark:text-white">Total</span>
                <span className="text-primary-600 dark:text-primary-400 text-2xl">{cartTotal.toFixed(2)}€</span>
              </div>
              <button
                onClick={onCheckout}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                Procéder au paiement
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
