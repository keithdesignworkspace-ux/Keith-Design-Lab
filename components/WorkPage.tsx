import React from 'react';
import { projects } from '../data/projects';
import { Squares } from './Squares';

interface WorkPageProps {
  onBack: () => void;
}

const WorkPage: React.FC<WorkPageProps> = ({ onBack }) => {
  return (
    <div className="fixed inset-0 text-white z-40 animate-fade-slide-up">
      {/* Background Grid */}
      <div className="absolute inset-0 -z-10">
        <Squares direction="diagonal" speed={0.3} />
      </div>

      {/* Scrollable Content */}
      <div className="w-full h-full p-8 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12 max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter">Selected Work</h1>
          <button 
            onClick={onBack} 
            aria-label="Go back to homepage" 
            className="group flex items-center gap-2 text-sm font-medium tracking-tight text-gray-300 hover:text-white transition-colors duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Home</span>
          </button>
        </header>
        <main className="max-w-5xl mx-auto mt-16 md:mt-24">
          <div className="space-y-24 md:space-y-32">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="opacity-0 animate-fade-slide-up group"
                style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
              >
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                  <div className={`w-full md:w-1/2 ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                    <div className="relative overflow-hidden rounded-lg shadow-2xl border-2 border-white/10 transition-all duration-300 group-hover:border-white/20">
                      <img 
                        src={project.image} 
                        alt={`Showcase for ${project.title}`} 
                        className="w-full object-cover aspect-[4/3] transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                    </div>
                  </div>

                  <div className={`w-full md:w-1/2 text-center md:text-left ${index % 2 !== 0 ? 'md:order-1 md:text-right' : ''}`}>
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-white mb-3">
                        {project.title}
                      </h2>
                      <p className="text-gray-300 font-light mb-6">
                        {project.description}
                      </p>
                      <div className={`flex flex-wrap gap-2 ${index % 2 !== 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                        {project.tags.map(tag => (
                          <span 
                            key={tag} 
                            className="text-xs font-medium text-orange-300 bg-orange-500/10 px-2.5 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default WorkPage;
