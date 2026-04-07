import React from 'react';
import { Code2, Zap, Target, BookOpen } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="relative bg-gradient-to-b from-[#0f172a] to-slate-950 text-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto max-w-6xl">
        <div className="space-y-16">
          
          {/* Header with gradient text */}
          <div className="text-center mx-auto max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              À propos de moi
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Développeur web passionné par l'architecture logicielle et l'expérience utilisateur exceptionnelle.
            </p>
          </div>

          {/* Main Content with Grid */}
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-12 items-stretch">
            
            {/* Left Side - Description cards */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-400/30 p-8 rounded-2xl backdrop-blur-md hover:border-blue-400/60 transition duration-300">
                <div className="flex items-start gap-4">
                  <Code2 className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Expertise Technique</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Maîtrise de <span className="text-blue-400 font-semibold">Next.js</span>, <span className="text-blue-400 font-semibold">React</span>, <span className="text-blue-400 font-semibold">TypeScript</span> et des meilleures pratiques du développement moderne.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-400/30 p-8 rounded-2xl backdrop-blur-md hover:border-purple-400/60 transition duration-300">
                <div className="flex items-start gap-4">
                  <Zap className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Performance & Optimisation</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Applications rapides et responsives, avec une attention particulière à l'accessibilité et à l'optimisation des performances.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-400/30 p-8 rounded-2xl backdrop-blur-md hover:border-cyan-400/60 transition duration-300">
                <div className="flex items-start gap-4">
                  <Target className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">Approche Utilisateur</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Code maintenable, expérience intuitive et design propre qui fascine et engage.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Mission Card with accent */}
            <div className="bg-gradient-to-br from-blue-600/30 via-purple-600/20 to-transparent border border-blue-400/50 rounded-3xl p-10 shadow-2xl backdrop-blur-xl flex flex-col justify-between min-h-[400px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl -z-10"></div>
              
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-8 h-8 text-blue-300" />
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    Ma mission
                  </h2>
                </div>
                <p className="text-gray-200 text-lg leading-relaxed font-light">
                  Transformer des idées en produits digitaux exceptionnels. Je crée des interfaces qui ne se contentent pas d'être belles — elles résolvent des problèmes réels et offrent une valeur tangible.
                </p>
              </div>

              <div className="pt-8 space-y-4 border-t border-blue-400/30">
                <p className="text-sm text-gray-300">✨ Design innovant + Code robuste = Résultats exceptionnels</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
