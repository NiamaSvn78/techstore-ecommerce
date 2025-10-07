import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Features from '../components/Features';
import { products } from '../data/products';

const Home = () => {
  // Sélectionner les 6 produits les mieux notés
  const featuredProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Bienvenue chez TechStore
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Découvrez les dernières technologies et gadgets high-tech au meilleur prix
            </p>
            <Link
              to="/boutique"
              className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl"
            >
              <span>Voir la Boutique</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <Features />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Produits en Vedette
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Découvrez notre sélection des meilleurs produits du moment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/boutique"
              className="inline-flex items-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-700 transition-all"
            >
              <span>Voir Tous les Produits</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Prêt à faire vos achats ?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Des milliers de produits vous attendent dans notre boutique
          </p>
          <Link
            to="/boutique"
            className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-50 transition-all"
          >
            <span>Commencer mes Achats</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

