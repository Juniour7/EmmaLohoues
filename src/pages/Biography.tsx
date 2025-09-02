import React from 'react';
import { Calendar, MapPin, Star, Trophy, Crown } from 'lucide-react';

const Biography = () => {
  const achievements = [
    "Prix de la meilleure actrice au China Golden Rooster & Hundred Flowers Film Festival (Chine)",
    "Prix de la meilleure comédienne au Festival international du film de Khouribga (Maroc)",
    "Étalon de Bronze au FESPACO 2011",
    "1er Prix du meilleur film de fiction au FESTICAB (Burundi)",
    "Invitée d'honneur au Festival de Cannes 2012",
    "Marraine de la 1ʳᵉ « Nuit de la série africaine » au FESPACO 2013",
    "Citoyenne d'honneur et ambassadrice de bonne volonté de la ville de Houston (2022)"
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
            Biographie
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Le parcours d'une artiste passionnée et d'une entrepreneure visionnaire
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Personal Info */}
          <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-2xl p-8 mb-12 border border-gray-700/50 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0">
                <img
                  src="/Emma 1.jpg"
                  alt="Emma Lohoues"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold text-white mb-4">Emma Lohoues</h2>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center justify-center md:justify-start">
                    <Calendar className="w-5 h-5 text-yellow-400 mr-3" />
                    <span>Née le 17 avril 1986</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start">
                    <MapPin className="w-5 h-5 text-yellow-400 mr-3" />
                    <span>Côte d'Ivoire</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start">
                    <Star className="w-5 h-5 text-yellow-400 mr-3" />
                    <span>Actrice • Animatrice • Entrepreneure</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Biography Text */}
          <div className="prose prose-lg prose-invert max-w-none mb-12">
            <div className="bg-gradient-to-r from-gray-900/30 to-gray-800/30 rounded-2xl p-8 border border-gray-700/30 backdrop-blur-sm">
              <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                Emma Lohoues, née le 17 avril 1986, est une actrice, animatrice et entrepreneure ivoirienne. 
                Diplômée d'un BTS en communication d'entreprise en 2007, elle se fait connaître du grand public 
                dès ses premières apparitions dans la série ivoirienne Classe A.
              </p>
              
              <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                Sa carrière prend un tournant décisif avec son rôle d'Estelle dans le film Le Mec Idéal de 
                Owell Brown, qui lui vaut plusieurs distinctions internationales. Au fil des années, Emma 
                s'impose comme une figure incontournable du cinéma et de la télévision africaine, enchaînant 
                films, séries et émissions télé.
              </p>
              
              <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                Elle diversifie également ses activités en collaborant avec des artistes ivoiriens de renom 
                et en animant des événements d'envergure. En 2022, son engagement et son rayonnement culturel 
                sont salués à l'international lorsqu'elle est faite « citoyenne d'honneur et ambassadrice de 
                bonne volonté » par le maire de Houston.
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div className="mb-12">
            <div className="flex items-center mb-8">
              <Trophy className="w-8 h-8 text-yellow-400 mr-4" />
              <h2 className="text-3xl font-bold text-white">Réalisations Notables</h2>
            </div>
            
            <div className="grid gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-r from-yellow-500/10 to-amber-500/10 rounded-xl p-6 border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-300 transform hover:scale-[1.02]"
                >
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-3 mr-4 flex-shrink-0 group-hover:bg-yellow-300 transition-colors" />
                    <p className="text-gray-300 group-hover:text-white transition-colors leading-relaxed">
                      {achievement}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Highlights */}
          <div className="bg-gradient-to-r from-yellow-500/10 to-amber-600/10 rounded-2xl p-8 border border-yellow-400/20">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Projets Marquants</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-yellow-400">Télévision</h4>
                <ul className="text-gray-300 space-y-2">
                  <li>• Villa Karayib (Canal+)</li>
                  <li>• Aïssa, Assinie, Les Lifeuses (Life TV)</li>
                  <li>• Présentatrice de la saison 2 de Koiffure Kitoko (Canal+)</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-amber-400">Festivals</h4>
                <ul className="text-gray-300 space-y-2">
                  <li>• Festival de Cannes 2012 (Invitée d'honneur)</li>
                  <li>• FESPACO 2013 (Marraine)</li>
                  <li>• Multiples festivals internationaux</li>
                </ul>
              </div>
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

export default Biography;