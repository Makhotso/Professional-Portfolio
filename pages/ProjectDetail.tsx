import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData';
import { ArrowLeft, CheckCircle, Code as CodeIcon, AlertTriangle, Layers, Github, Linkedin, ExternalLink } from 'lucide-react';
import CodeHighlighter from '../components/CodeHighlighter';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <h2 className="text-2xl text-slate-800">Project not found</h2>
        <Link to="/#projects" className="text-brand-primary mt-4 inline-block hover:underline">Return to Projects</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      
      {/* Header & Hero Image */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 mb-12 shadow-sm overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link to="/#projects" className="inline-flex items-center text-slate-500 hover:text-brand-primary mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Projects
          </Link>
          <h1 className="text-4xl font-normal text-brand-text mb-8">{project.title}</h1>
          
          {/* Project Hero Image */}
          <div className="relative w-full h-[300px] md:h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-slate-100 group">
            <img 
              src={project.imageUrl} 
              alt={`${project.title} Showcase`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid: Overview, Problem, Solution & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          
          {/* Left Column: Core Info */}
          <div className="lg:col-span-2 space-y-12">
            
            <section>
              <h3 className="flex items-center text-2xl font-medium text-brand-text mb-4">
                <Layers className="mr-3 text-brand-primary" /> Overview
              </h3>
              <p className="text-slate-600 leading-relaxed text-lg">{project.overview}</p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {/* Problem Card - Clean Professional Style */}
               <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
                 <div className="absolute top-0 left-0 bottom-0 w-1 bg-slate-400"></div>
                 <h4 className="text-lg font-medium text-slate-900 mb-3 pl-3">The Problem</h4>
                 <p className="text-slate-600 text-sm leading-relaxed pl-3 border-l border-slate-100">{project.problem}</p>
               </div>

               {/* Solution Card - Brand Accent Style */}
               <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group hover:border-brand-primary/30 transition-all">
                 <div className="absolute top-0 left-0 bottom-0 w-1 bg-brand-primary"></div>
                 <h4 className="text-lg font-medium text-brand-primary mb-3 pl-3">The Solution</h4>
                 <p className="text-slate-600 text-sm leading-relaxed pl-3 border-l border-slate-100">{project.solution}</p>
               </div>
            </section>

          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-6">
            
            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" 
                   className="flex items-center justify-center bg-white hover:bg-slate-50 text-slate-800 py-3 rounded-xl transition-all border border-slate-200 hover:border-slate-300 shadow-sm group">
                   <Github className="w-5 h-5 mr-3 text-slate-600 group-hover:text-black" />
                   <span className="text-sm font-semibold">View on GitHub</span>
                </a>
              )}
               {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" 
                   className="flex items-center justify-center bg-brand-primary hover:bg-violet-700 text-white py-3 rounded-xl transition-all shadow-md shadow-brand-primary/20">
                   <ExternalLink className="w-5 h-5 mr-3" />
                   <span className="text-sm font-semibold">Live Demo</span>
                </a>
              )}
               {project.linkedinPostUrl && (
                <a href={project.linkedinPostUrl} target="_blank" rel="noopener noreferrer" 
                   className="flex items-center justify-center bg-[#0077b5] hover:bg-[#006396] text-white py-3 rounded-xl transition-all shadow-md shadow-blue-500/20">
                   <Linkedin className="w-5 h-5 mr-3" />
                   <span className="text-sm font-semibold">LinkedIn Post</span>
                </a>
              )}
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="flex items-center text-lg font-medium text-brand-text mb-4">
                Tech Stack & Tools
              </h4>
              <ul className="flex flex-wrap gap-2">
                {project.tools.map(tool => (
                  <li key={tool} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full border border-slate-200">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Full Width Bottom Sections */}
        <div className="space-y-12">
            
            {/* Code Highlights */}
            <section>
              <h3 className="flex items-center text-2xl font-medium text-brand-text mb-4">
                <CodeIcon className="mr-3 text-brand-primary" /> Code Highlights
              </h3>
              <div className="bg-[#0f172a] p-6 rounded-xl border border-slate-800 overflow-x-auto shadow-2xl w-full">
                <CodeHighlighter code={project.codeHighlight} />
              </div>
            </section>

            {/* Key Challenges */}
            <section>
              <h3 className="flex items-center text-2xl font-medium text-brand-text mb-4">
                 <AlertTriangle className="mr-3 text-brand-primary" /> Key Challenges
              </h3>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 w-full">
                <p className="text-slate-600 text-sm italic leading-relaxed">
                  "{project.challenges}"
                </p>
              </div>
            </section>

            {/* Results & Impact */}
            <section>
               <h3 className="flex items-center text-2xl font-medium text-brand-text mb-4">
                <CheckCircle className="mr-3 text-brand-primary" /> Results & Impact
              </h3>
              <p className="text-slate-600 leading-relaxed text-lg">{project.results}</p>
            </section>

        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;