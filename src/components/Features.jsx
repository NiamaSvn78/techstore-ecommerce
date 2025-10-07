import React from 'react';
import { Truck, Shield, Package, CreditCard } from 'lucide-react';

export default function Features() {
  const features = [
    { icon: Truck, title: "Livraison gratuite", desc: "Dès 50€ d'achat", color: "bg-blue-500" },
    { icon: Shield, title: "Paiement sécurisé", desc: "100% protégé", color: "bg-green-500" },
    { icon: Package, title: "Retours gratuits", desc: "Sous 30 jours", color: "bg-orange-500" },
    { icon: CreditCard, title: "Paiement flexible", desc: "3x sans frais", color: "bg-purple-500" }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-12">
      {features.map((feature, idx) => (
        <div 
          key={idx} 
          className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white dark:bg-dark-800 shadow-lg hover:shadow-2xl transition-all duration-300 hover-lift border border-gray-100 dark:border-dark-700"
        >
          <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
            <feature.icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-bold mb-2 dark:text-white text-lg">{feature.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
        </div>
      ))}
    </div>
  );
}
