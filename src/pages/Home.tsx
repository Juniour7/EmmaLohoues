import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Twitter, Crown } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';

const Home = () => {
  const socialLinks = [
    { icon: Facebook, url: 'https://www.facebook.com/EmmaLohouesOfficiel/', label: 'Facebook' },
    { icon: Instagram, url: 'https://www.instagram.com/emmalohouesofficial/', label: 'Instagram' },
    { icon: FaTiktok, url: 'https://www.tiktok.com/@emmalohoues', label: 'TikTok' },
    { icon: Youtube, url: 'https://www.youtube.com/channel/UCHnBaRx6xR7tZkDphdMXQoQ', label: 'YouTube' },
    { icon: Twitter, url: 'https://x.com/EmmaLohoues', label: 'X (Twitter)' },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/Emma.jpg"
            alt="Emma Lohoues"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="animate-fade-in-up">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
              EMMA
            </h1>
            <h2 className="text-4xl md:text-6xl font-light mb-8 text-white/90">
              LOHOUES
            </h2>
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Actrice • Animatrice • Entrepreneure
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/filmographie"
                className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-semibold rounded-full hover:from-yellow-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Découvrir mon travail
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
              >
                Collaboration
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
              Suivez-moi
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Restez connectés pour découvrir mes derniers projets et actualités
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center p-6 bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl backdrop-blur-sm border border-gray-700/50 hover:border-rose-400/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                  className="group flex flex-col items-center p-6 bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl backdrop-blur-sm border border-gray-700/50 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                    {social.label}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <Link
              to="/filmographie"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-500/20 to-amber-600/20 p-8 border border-gray-700/50 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-amber-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 text-white">Filmographie</h3>
                <p className="text-gray-300 mb-4">Découvrez mes rôles au cinéma et à la télévision</p>
                <span className="text-yellow-400 font-semibold group-hover:text-yellow-300 transition-colors">
                  Explorer →
                </span>
              </div>
            </Link>

            <Link
              to="/biographie"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500/20 to-yellow-600/20 p-8 border border-gray-700/50 hover:border-amber-400/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-yellow-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 text-white">Biographie</h3>
                <p className="text-gray-300 mb-4">Mon parcours et mes accomplissements</p>
                <span className="text-amber-400 font-semibold group-hover:text-amber-300 transition-colors">
                  Lire →
                </span>
              </div>
            </Link>

            <Link
              to="/entreprise"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-600/20 to-amber-700/20 p-8 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 to-amber-700/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 text-white">Empire 17</h3>
                <p className="text-gray-300 mb-4">Mon entreprise de beauté et bien-être</p>
                <span className="text-yellow-400 font-semibold group-hover:text-yellow-300 transition-colors">
                  Découvrir →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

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
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-yellow-400 hover:bg-gray-700 transition-all duration-300"
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Navigation</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-yellow-400 transition-colors">Accueil</Link></li>
                <li><Link to="/filmographie" className="text-gray-400 hover:text-yellow-400 transition-colors">Filmographie</Link></li>
                <li><Link to="/biographie" className="text-gray-400 hover:text-yellow-400 transition-colors">Biographie</Link></li>
                <li><Link to="/entreprise" className="text-gray-400 hover:text-yellow-400 transition-colors">Entreprise</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-yellow-400 transition-colors">Contact</Link></li>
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

export default Home;