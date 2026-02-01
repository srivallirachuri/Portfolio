
import React from 'react';
import { EXPERIENCE } from '../constants';

const ExperienceSection: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-900 mb-10 flex items-center">
        <i className="fas fa-briefcase text-indigo-600 mr-4"></i>
        Professional Journey
      </h2>
      <div className="space-y-12">
        {EXPERIENCE.map((exp, index) => (
          <div key={index} className="relative pl-8 border-l-2 border-slate-200">
            <div className="absolute -left-2.5 top-0 w-5 h-5 bg-white border-4 border-indigo-600 rounded-full shadow-sm"></div>
            <div className="mb-1 text-xs font-bold uppercase tracking-widest text-indigo-600">
              {exp.period}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
            <div className="text-slate-500 font-medium mb-4">{exp.company}</div>
            <ul className="space-y-2">
              {exp.description.map((item, i) => (
                <li key={i} className="text-slate-600 text-sm flex items-start">
                  <span className="text-indigo-400 mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;
