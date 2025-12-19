import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData';
import { ArrowRight, Tag, ExternalLink, Award, Sparkles } from 'lucide-react';

const ProjectCard: React.FC<{ project: any; isCapstone?: boolean }> = ({ project, isCapstone }) => (
  <div className={`bg-white rounded-xl overflow-hidden border ${isCapstone ? 'border-amber-300 shadow-[0_20px_50px_rgba(245,158,11,0.2)] scale-[1.01]' : 'border-slate-200 shadow-md'} hover:shadow-xl hover:border-brand-primary/30 transition-all duration-300 flex flex-col h-full group`}>
    <Link to={`/projects/${project.id}`} className="block relative h-48 overflow-hidden cursor-pointer bg-white">
      <img 
        src={project.imageUrl} 
        alt={project.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      {isCapstone && (
        <div className="absolute top-4 left-4 z-10">
          <div className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 text-slate-900 text-[10px] font-bold px-3 py-1 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.6)] flex items-center border border-white/50">
            <Award className="w-3 h-3 mr-1" /> MASTERPIECE
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </Link>
    
    <div className="p-6 flex-1 flex flex-col">
      <h3 className="text-xl font-normal text-brand-text mb-2 group-hover:text-brand-primary transition-colors">
        <Link to={`/projects/${project.id}`}>
          {project.title}
        </Link>
      </h3>
      <p className="text-slate-600 text-sm mb-4 flex-1">
        {project.shortDescription}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.slice(0, 3).map(tag => (
          <span key={tag} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-brand-primary border border-slate-200">
            <Tag className="w-3 h-3 mr-1" /> {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-col sm:flex-row gap-4 border-t border-slate-100 pt-4">
        <Link 
          to={`/projects/${project.id}`}
          className="inline-flex items-center text-brand-primary font-semibold hover:text-violet-800 transition-colors text-sm"
        >
          View Details <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
        {project.demoUrl && (
          <a 
            href={project.demoUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center text-slate-500 font-medium hover:text-brand-accent transition-colors text-sm"
          >
            Live Demo <ExternalLink className="ml-1 h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  </div>
);

const Projects: React.FC = () => {
  const capstoneProject = PROJECTS.find(p => p.id === 'mzansifix');
  const otherProjects = PROJECTS.filter(p => p.id !== 'mzansifix');

  return (
    <div className="w-full bg-slate-50/50">
      
      {/* Capstone Section - Celebrative Design */}
      {capstoneProject && (
        <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Celebratory Background Elements */}
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-brand-primary/10 to-brand-accent/5"></div>
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-12 text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="relative">
                  {/* Brighter Gold Icon with Enhanced Bloom */}
                  <Award className="h-20 w-20 text-amber-400 animate-pulse drop-shadow-[0_0_30px_rgba(251,191,36,0.8)]" />
                  <Sparkles className="absolute -top-3 -right-3 h-8 w-8 text-yellow-200 animate-bounce drop-shadow-[0_0_10px_rgba(254,240,138,0.8)]" />
                  <Sparkles className="absolute -bottom-2 -left-4 h-5 w-5 text-yellow-100 animate-pulse opacity-70" />
                </div>
              </div>
              
              <h1 className="text-5xl font-normal text-slate-900 mb-2 tracking-tight">Capstone</h1>
              <div className="h-1.5 w-32 bg-brand-primary mx-auto rounded-full mb-6 shadow-[0_0_10px_rgba(124,58,237,0.3)]"></div>
              
              <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg font-medium leading-relaxed italic">
                The culmination of technical excellence: Bridging human challenges with AI-driven infrastructure solutions.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="w-full md:w-[450px] transform hover:scale-[1.02] transition-transform duration-500">
                <ProjectCard project={capstoneProject} isCapstone={true} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Regular Projects Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-normal text-brand-text mb-4">What I've Done</h2>
          <div className="h-1 w-24 bg-brand-primary mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-500 max-w-2xl mx-auto">
            A selection of technical projects exploring the intersection of user experience and machine learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;