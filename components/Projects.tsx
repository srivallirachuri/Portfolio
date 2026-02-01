
import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-indigo-400 transition-all duration-300 shadow-sm">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {project.techStack.slice(0, 3).map(tech => (
            <span key={tech} className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider rounded text-indigo-600">
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {project.problem}
        </p>

        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-indigo-600 font-bold text-sm flex items-center hover:text-indigo-700 mb-4 transition-colors"
        >
          {isExpanded ? 'Show Less' : 'View Full Details'}
          <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'} ml-2 text-xs`}></i>
        </button>

        {isExpanded && (
          <div className="space-y-4 animate-fadeIn border-t border-slate-200 pt-4">
            <div>
              <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Key Features</h4>
              <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                {project.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
            {project.backendExplanation && (
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Backend Architecture</h4>
                <p className="text-sm text-slate-600">{project.backendExplanation}</p>
              </div>
            )}
            {project.dbSchema && (
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Database Schema</h4>
                <code className="text-[10px] bg-slate-200 p-2 rounded block leading-relaxed text-slate-800">
                  {project.dbSchema}
                </code>
              </div>
            )}
            {project.roleLearnings && (
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Role & Outcomes</h4>
                <p className="text-sm text-slate-600 italic">"{project.roleLearnings}"</p>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-4 mt-6">
          <a href="https://github.com/srivallirachuri?tab=repositories" className="flex-1 py-2 bg-slate-900 text-white text-center text-sm font-bold rounded-lg hover:bg-black transition-colors">
            <i className="fab fa-github mr-2"></i>Code
          </a>
          <a href="#" className="flex-1 py-2 border border-slate-300 text-slate-700 text-center text-sm font-bold rounded-lg hover:border-indigo-600 hover:text-indigo-600 transition-colors">
            <i className="fas fa-external-link-alt mr-2"></i>Demo
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Work</h2>
          <p className="text-slate-500">
            A selection of my most challenging full-stack projects, demonstrating my ability to handle both complex logic and elegant interfaces.
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <span className="text-sm font-medium text-slate-400">Showing {PROJECTS.length} Projects</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
