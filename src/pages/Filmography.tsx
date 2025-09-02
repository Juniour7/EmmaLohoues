import React from 'react';
import { Film, Tv, Award, Crown } from 'lucide-react';

const Filmography = () => {
  const films = [
    {
      year: '2006',
      title: "Class'A",
      production: 'Martika Production',
      type: 'Série'
    },
    {
      year: '2011',
      title: 'Le Mec idéal',
      director: "d'Owell Brown",
      role: 'Domonique',
      type: 'Long métrage'
    },
    {
      year: '2015',
      title: "Braquage à l'africaine",
      director: "d'Owell Brown",
      type: 'Long métrage'
    }
  ];

  const tvShows = [
    {
      year: '2014',
      title: 'Villa Karayib',
      role: 'Akissi',
      type: 'Série télévisée'
    },
    {
      year: '2018',
      title: 'Aissa',
      role: 'Lena',
      type: 'Série télévisée'
    },
    {
      year: '2019',
      title: 'Assinie',
      role: 'Dominique',
      episodes: '5 épisodes',
      type: 'Série télévisée'
    }
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
            Filmographie
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Un parcours artistique riche marqué par des rôles mémorables au cinéma et à la télévision
          </p>
        </div>

        {/* Cinema Section */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <Film className="w-8 h-8 text-yellow-400 mr-4" />
            <h2 className="text-3xl font-bold text-white">Cinéma</h2>
          </div>
          
          <div className="grid gap-6">
            {films.map((film, index) => (
              <div
                key={index}
                className="group bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-2xl p-6 border border-gray-700/50 hover:border-yellow-400/50 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-2xl font-bold text-yellow-400 mr-4">{film.year}</span>
                      <h3 className="text-xl font-semibold text-white group-hover:text-yellow-300 transition-colors">
                        {film.title}
                      </h3>
                    </div>
                    <div className="text-gray-300 space-y-1">
                      {film.director && <p>Réalisé par {film.director}</p>}
                      {film.role && <p>Rôle: {film.role}</p>}
                      {film.production && <p>Production: {film.production}</p>}
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="inline-block px-4 py-2 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-medium">
                      {film.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Television Section */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <Tv className="w-8 h-8 text-amber-400 mr-4" />
            <h2 className="text-3xl font-bold text-white">Télévision</h2>
          </div>
          
          <div className="grid gap-6">
            {tvShows.map((show, index) => (
              <div
                key={index}
                className="group bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-2xl p-6 border border-gray-700/50 hover:border-amber-400/50 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-2xl font-bold text-amber-400 mr-4">{show.year}</span>
                      <h3 className="text-xl font-semibold text-white group-hover:text-amber-300 transition-colors">
                        {show.title}
                      </h3>
                    </div>
                    <div className="text-gray-300 space-y-1">
                      {show.role && <p>Rôle: {show.role}</p>}
                      {show.episodes && <p>{show.episodes}</p>}
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="inline-block px-4 py-2 bg-amber-500/20 text-amber-300 rounded-full text-sm font-medium">
                      {show.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Awards Section */}
        <section>
          <div className="flex items-center mb-8">
            <Award className="w-8 h-8 text-yellow-400 mr-4" />
            <h2 className="text-3xl font-bold text-white">Distinctions</h2>
          </div>
          
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-2xl p-8 border border-yellow-400/20">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-yellow-400 mb-4">Prix Internationaux</h3>
                <div className="space-y-3">
                  <p className="text-gray-300">
                    🏆 Prix de la meilleure actrice au China Golden Rooster & Hundred Flowers Film Festival
                  </p>
                  <p className="text-gray-300">
                    🏆 Prix de la meilleure comédienne au Festival international du film de Khouribga (Maroc)
                  </p>
                  <p className="text-gray-300">
                    🏆 Étalon de Bronze au FESPACO 2011
                  </p>
                  <p className="text-gray-300">
                    🏆 1er Prix du meilleur film de fiction au FESTICAB (Burundi)
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-yellow-400 mb-4">Reconnaissances</h3>
                <div className="space-y-3">
                  <p className="text-gray-300">
                    🌟 Invitée d'honneur au Festival de Cannes 2012
                  </p>
                  <p className="text-gray-300">
                    🌟 Marraine de la 1ʳᵉ « Nuit de la série africaine » au FESPACO 2013
                  </p>
                  <p className="text-gray-300">
                    🌟 Citoyenne d'honneur et ambassadrice de bonne volonté de Houston (2022)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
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

export default Filmography;