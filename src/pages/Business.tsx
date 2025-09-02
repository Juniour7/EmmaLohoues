import React from 'react';
import { Crown, Sparkles, Heart, Leaf, Palette, Scissors } from 'lucide-react';

const Business = () => {
  const services = [
    {
      icon: Sparkles,
      title: 'Cosmétiques de luxe',
      description: 'Produits de beauté haut de gamme pour sublimer votre éclat naturel',
      color: 'from-yellow-500 to-amber-600'
    },
    {
      icon: Heart,
      title: 'Spa & bien-être',
      description: 'Soins relaxants et thérapeutiques pour votre détente absolue',
      color: 'from-amber-500 to-yellow-600'
    },
    {
      icon: Palette,
      title: 'Onglerie professionnelle',
      description: 'Services de manucure et nail art par des experts qualifiés',
      color: 'from-yellow-600 to-amber-700'
    },
    {
      icon: Crown,
      title: 'Perruques haut de gamme',
      description: 'Collection exclusive de perruques et extensions premium',
      color: 'from-amber-600 to-yellow-700'
    },
    {
      icon: Leaf,
      title: 'Thés traitants & amincissants',
      description: 'Infusions naturelles pour votre bien-être et votre silhouette',
      color: 'from-yellow-500 to-amber-500'
    },
    {
      icon: Scissors,
      title: 'Make-up exclusif',
      description: 'Maquillage professionnel et produits de beauté signature',
      color: 'from-amber-500 to-yellow-500'
    }
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
            Empire 17
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Une enseigne reconnue à l'international pour la qualité exceptionnelle et la diversité de ses produits
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-yellow-500/10 to-amber-600/10 rounded-2xl p-8 mb-16 border border-yellow-400/20 backdrop-blur-sm">
          <div className="text-center">
            <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-6">Notre Mission</h2>
            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Sublimer chaque femme en lui offrant le meilleur de l'innovation, du confort et de l'élégance. 
              Empire 17 propose un univers complet dédié à la beauté, au bien-être et au raffinement.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Nos Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-b from-gray-900/50 to-gray-800/50 rounded-2xl p-8 border border-gray-700/50 hover:border-rose-400/50 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                  className="group bg-gradient-to-b from-gray-900/50 to-gray-800/50 rounded-2xl p-8 border border-gray-700/50 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-yellow-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Company Values */}
        <div className="bg-gradient-to-r from-yellow-500/10 to-amber-600/10 rounded-2xl p-8 border border-yellow-400/20 backdrop-blur-sm">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Nos Valeurs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Excellence</h3>
              <p className="text-gray-300">
                Nous nous engageons à offrir uniquement des produits et services de la plus haute qualité
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Bienveillance</h3>
              <p className="text-gray-300">
                Chaque cliente est unique et mérite une attention personnalisée et respectueuse
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-600 to-amber-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Élégance</h3>
              <p className="text-gray-300">
                L'art de révéler la beauté intérieure à travers des créations raffinées
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Crown className="w-8 h-8 text-yellow-400" />
                <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                  Emma Lohoues
                </span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Actrice, animatrice et entrepreneure ivoirienne. Fondatrice d'Empire 17.
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Navigation</h3>
              <ul className="space-y-2">
                <li><a href="/" className="text-gray-400 hover:text-yellow-400 transition-colors">Accueil</a></li>
                <li><a href="/filmographie" className="text-gray-400 hover:text-yellow-400 transition-colors">Filmographie</a></li>
                <li><a href="/biographie" className="text-gray-400 hover:text-yellow-400 transition-colors">Biographie</a></li>
                <li><a href="/entreprise" className="text-gray-400 hover:text-yellow-400 transition-colors">Entreprise</a></li>
                <li><a href="/contact" className="text-gray-400 hover:text-yellow-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="mailto:agentlohoues@gmail.com" className="hover:text-yellow-400 transition-colors">
                    agentlohoues@gmail.com
                  </a>
                </li>
                <li>Côte d'Ivoire</li>
                <li>Réponse sous 24h</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 Emma Lohoues. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Business;