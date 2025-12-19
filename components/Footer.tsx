import React from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PERSONAL_DETAILS, CAPACITI_DETAILS } from '../data/portfolioData';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-brand-text">Thato Mphahlele</h3>
            <p className="text-slate-600 text-xs leading-relaxed max-w-xs">
              {PERSONAL_DETAILS.tagline || "Digital Associate specializing in AI/ML and Full-Stack Development."}
            </p>
            <div className="flex space-x-4 pt-1">
              <a href={`https://${PERSONAL_DETAILS.github}`} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-primary transition-colors">
                <Github size={18} />
              </a>
              <a href={`https://${PERSONAL_DETAILS.linkedin}`} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-primary transition-colors">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${PERSONAL_DETAILS.email}`} className="text-slate-400 hover:text-brand-primary transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-1.5">
              <li><a href="#/projects" className="text-slate-600 hover:text-brand-primary text-xs transition-colors">Projects</a></li>
              <li><a href="#/career" className="text-slate-600 hover:text-brand-primary text-xs transition-colors">CV</a></li>
              <li><a href="#/contact" className="text-slate-600 hover:text-brand-primary text-xs transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Education Info */}
          <div className="space-y-3">
             <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">Education & Training</h3>
             <div className="text-slate-600 text-xs">
               <p className="font-medium text-brand-text mb-1">{CAPACITI_DETAILS.name}</p>
               <div className="flex items-start mb-1.5">
                 <MapPin size={14} className="mr-2 mt-0.5 shrink-0 text-brand-accent" />
                 <span>{CAPACITI_DETAILS.address}</span>
               </div>
               <p><a href={`http://${CAPACITI_DETAILS.website}`} className="hover:text-brand-primary transition-colors">{CAPACITI_DETAILS.website}</a></p>
             </div>
          </div>

        </div>
        <div className="mt-6 pt-6 border-t border-slate-200 text-center">
          <p className="text-slate-400 text-xs">
            &copy; {new Date().getFullYear()} Thato Mphahlele. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;