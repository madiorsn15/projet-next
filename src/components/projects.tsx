import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    title: "Portfolio Website",
    description: "Un site portfolio moderne présentant des projets, des compétences et des informations de contact.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800&h=500",
    tags: ["Next.js", "React", "CSS"],
    link: "#"
  },
  {
    title: "Landing page produit",
    description: "Une page de présentation visuelle pour un produit avec un design soigné et une mise en page responsive.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=500",
    tags: ["HTML", "CSS", "UX"],
    link: "#"
  },
  {
    title: "Blog personnel",
    description: "Un blog simple et élégant pour partager des idées et des études de cas de développement.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800&h=500",
    tags: ["Markdown", "SEO", "Performance"],
    link: "#"
  }
];

export default function ProjectsSection() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-[#0f172a] to-black text-white py-20 px-6 md:px-12 lg:px-24 min-h-screen overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-40 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-pink-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto max-w-6xl">
        <div className="space-y-16">
          
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              Mes Projets
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Découvrez une sélection de mes réalisations qui démontrent ma passion pour le design et le développement.
            </p>
          </div>

          {/* Projects Grid with new design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden hover:border-cyan-400/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 transition-all duration-500 -z-10"></div>

                {/* Image Container with overlay */}
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent group-hover:from-slate-900/70 transition-all duration-500"></div>
                </div>

                {/* Content */}
                <div className="p-8 space-y-4 h-full flex flex-col">
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow group-hover:text-gray-300 transition-colors">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 text-xs font-semibold px-3 py-1 rounded-full border border-cyan-500/30 group-hover:border-cyan-400/60 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Button */}
                  <Link 
                    href={project.link}
                    className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-lg text-center transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 transform group-hover:translate-y-[-2px]"
                  >
                    Voir le projet →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
