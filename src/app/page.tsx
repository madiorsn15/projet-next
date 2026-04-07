import Image from 'next/image';
import Link from 'next/link';
import Skills from '@/components/skills';
import AboutSection from '@/components/about';

function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 max-w-6xl">
        
        <div className="flex-1 space-y-8 max-w-2xl text-center md:text-left">
          <div className="inline-block text-sm font-semibold text-blue-400 bg-blue-400/10 px-4 py-2 rounded-full md:w-fit">
            👋 Bienvenue sur mon portfolio
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 leading-tight">
            Je suis développeur web
          </h1>
          
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            Je conçois des expériences numériques exceptionnelles avec{' '}
            <span className="font-semibold text-blue-400">Next.js</span>,{' '}
            <span className="font-semibold text-blue-400">React</span> et{' '}
            <span className="font-semibold text-purple-400">TypeScript</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Link 
              href="/projects" 
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 py-4 rounded-lg transition duration-300 shadow-lg transform hover:scale-105 text-center"
            >
              Voir mes projets
            </Link>
            
            <Link 
              href="/contact" 
              className="bg-transparent border-2 border-gray-600 hover:border-blue-400 text-gray-100 hover:text-blue-400 font-semibold px-8 py-4 rounded-lg transition duration-300 text-center"
            >
              Me contacter
            </Link>
          </div>
        </div>

        <div className="flex-1 flex justify-center md:justify-end">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-[40px] opacity-30 animate-pulse"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-blue-400/50 shadow-2xl">
              <Image
                src="/persona.png"
                alt="Portrait de profil"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Skills />
    </main>
  );
}
