import React, { useState, useContext } from 'react';
import { X, CreditCard, Truck, CheckCircle, ArrowLeft } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export default function Checkout({ isOpen, onClose }) {
  const { cart, cartTotal, clearCart } = useContext(ShopContext);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Simuler la commande
      setStep(4);
      setTimeout(() => {
        clearCart();
      }, 3000);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold dark:text-white mb-4">Informations de livraison</h3>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="Prénom"
                value={formData.firstName}
                onChange={handleInputChange}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Nom"
                value={formData.lastName}
                onChange={handleInputChange}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                required
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Téléphone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              required
            />
            <input
              type="text"
              name="address"
              placeholder="Adresse"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="city"
                placeholder="Ville"
                value={formData.city}
                onChange={handleInputChange}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                required
              />
              <input
                type="text"
                name="postalCode"
                placeholder="Code postal"
                value={formData.postalCode}
                onChange={handleInputChange}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                required
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold dark:text-white mb-4">Informations de paiement</h3>
            <input
              type="text"
              name="cardNumber"
              placeholder="Numéro de carte"
              value={formData.cardNumber}
              onChange={handleInputChange}
              maxLength="16"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="cardExpiry"
                placeholder="MM/AA"
                value={formData.cardExpiry}
                onChange={handleInputChange}
                maxLength="5"
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                required
              />
              <input
                type="text"
                name="cardCVV"
                placeholder="CVV"
                value={formData.cardCVV}
                onChange={handleInputChange}
                maxLength="3"
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                required
              />
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                🔒 Paiement 100% sécurisé via SSL
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold dark:text-white mb-4">Récapitulatif de la commande</h3>
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg space-y-3">
              <div>
                <p className="font-semibold dark:text-white mb-2">Livraison</p>
                <p className="text-sm dark:text-gray-300">{formData.firstName} {formData.lastName}</p>
                <p className="text-sm dark:text-gray-300">{formData.address}</p>
                <p className="text-sm dark:text-gray-300">{formData.postalCode} {formData.city}</p>
              </div>
              <div className="border-t dark:border-gray-700 pt-3">
                <p className="font-semibold dark:text-white mb-2">Produits ({cart.length})</p>
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm dark:text-gray-300 mb-1">
                    <span>{item.name} x{item.quantity}</span>
                    <span>{(item.price * item.quantity).toFixed(2)}€</span>
                  </div>
                ))}
              </div>
              <div className="border-t dark:border-gray-700 pt-3">
                <div className="flex justify-between font-bold text-lg dark:text-white">
                  <span>Total</span>
                  <span className="text-blue-600 dark:text-blue-400">{cartTotal.toFixed(2)}€</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
            <CheckCircle className="w-24 h-24 text-green-500" />
            <h3 className="text-2xl font-bold dark:text-white">Commande confirmée !</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Merci pour votre achat. Vous recevrez un email de confirmation à {formData.email}
            </p>
            <button
              onClick={() => {
                onClose();
                setStep(1);
              }}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
            >
              Retour à l'accueil
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b dark:border-gray-800">
            <div className="flex items-center gap-4">
              {step > 1 && step < 4 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                >
                  <ArrowLeft className="w-5 h-5 dark:text-gray-300" />
                </button>
              )}
              <h2 className="text-2xl font-bold dark:text-white">
                {step === 4 ? 'Confirmation' : 'Paiement'}
              </h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
              <X className="w-6 h-6 dark:text-gray-300" />
            </button>
          </div>

          {step < 4 && (
            <div className="flex items-center justify-center gap-2 p-4 bg-gray-50 dark:bg-gray-800">
              {[1, 2, 3].map((num) => (
                <React.Fragment key={num}>
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
                    step >= num ? 'bg-blue-600 text-white' : 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {num}
                  </div>
                  {num < 3 && <div className={`w-12 h-1 ${step > num ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'}`} />}
                </React.Fragment>
              ))}
            </div>
          )}

          <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 200px)' }}>
            <form onSubmit={handleSubmit}>
              {renderStep()}
              
              {step < 4 && (
                <button
                  type="submit"
                  className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg transition flex items-center justify-center gap-2"
                >
                  {step === 3 ? (
                    <>
                      <CreditCard className="w-5 h-5" />
                      Confirmer et payer {cartTotal.toFixed(2)}€
                    </>
                  ) : (
                    <>
                      Continuer
                    </>
                  )}
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
