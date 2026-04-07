import React from 'react';
import { 
  Atom, 
  Database, 
  Layers, 
  GitBranch, 
  Cpu, 
  Server,
  Code2
} from 'lucide-react';

const skills = [
  { name: 'React', icon: Atom },
  { name: 'Node.js', icon: Server },
  { name: 'Express', icon: Layers },
  { name: 'MongoDB', icon: Database },
  { name: 'PostgreSQL', icon: Database },
  { name: 'JavaScript', icon: Code2 },
  { name: 'Git', icon: GitBranch },
  { name: 'TypeScript', icon: Cpu },
];

export default function Skills() {
  return (
    <section className="bg-[#0f172a] text-white py-20 px-6 md:px-12 lg:px-24">
      <div className="container mx-auto">
        <div className="mb-12">
          <p className="text-purple-500 font-semibold text-sm tracking-widest uppercase mb-2">
            Stack Technique
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Compétences
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="bg-[#1e293b] hover:bg-[#2d3a4f] transition-colors duration-300 p-8 rounded-xl flex flex-col items-center justify-center gap-4 border border-gray-800"
            >
              <skill.icon className="w-12 h-12 text-blue-400" />
              <span className="text-gray-300 font-medium">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
